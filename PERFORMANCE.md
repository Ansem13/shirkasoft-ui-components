# Rendimiento y optimización

Este documento recoge las mediciones de la iteración **2.0** y las optimizaciones
aplicadas al showcase y a la librería. Todas las cifras salen de un build de
producción limpio y se pueden reproducir con los comandos del final.

## Metodología

- **Build**: `ng build showcase --configuration production --stats-json` sobre
  Angular 22.3.2, sin caché (`.angular/cache` y `dist` eliminados antes de medir).
- **Bytes**: tamaño real en disco. `kB = 1000 B`.
- **Compresión**: `gzip -9` y brotli por defecto. Angular calcula el
  _estimated transfer size_ con brotli, así que esa columna es la comparable con
  la tabla del build.
- **Initial**: `main`, `styles` y `polyfills`, lo que el navegador necesita antes
  de renderizar. Los chunks de rutas lazy se miden aparte.
- **Paquete**: tarball generado con `npm pack` desde `dist/ui-components`.
- **Verificación funcional**: capturas con Firefox headless sobre el build de
  producción (home, table, date-picker, timeline, knob y toggle).

> Limitación: en este entorno no hay Lighthouse, Playwright ni throttling de red,
> por lo que **no** se publican LCP/TBT/CLS. Las cifras de bytes y módulos son
> medidas; las de experiencia de carga quedan pendientes de una auditoría con
> Lighthouse en CI.

## Showcase: antes vs. después

Antes = commit `b267682` (release 2.0.0). Después = esta iteración.

| Métrica (initial)      |          Antes |        Después |    Δ |      Δ % |
| ---------------------- | -------------: | -------------: | ---: | -------: |
| Sin comprimir          |    952,439 B |    823,781 B | −128,658 B |  −13.5 % |
| gzip -9                |    177,694 B |    148,413 B |  −29,281 B |  −16.5 % |
| brotli                 |    145,390 B |    125,445 B |  −19,945 B |  −13.7 % |
| CSS                    |    128,296 B |     76,341 B |  −51,955 B |  −40.5 % |
| CSS gzip               |     19,974 B |     12,644 B |   −7,330 B |  −36.7 % |
| CSS brotli             |     10,648 B |     10,553 B |      −95 B |   −0.9 % |
| `main` JS              |    788,267 B |    747,440 B |  −40,827 B |   −5.2 % |
| `main` brotli          |    123,097 B |    114,892 B |   −8,205 B |   −6.7 % |
| `polyfills`            |     35,876 B |          0 B |  −35,876 B |   −100 % |

Chunks lazy después: **33** ficheros, 778,534 B sin comprimir (234,345 B gzip,
207,511 B brotli). El más grande es `chart.js` (214 kB), que solo se descarga al
entrar en la página de Chart.

### Qué se optimizó

1. **Zoneless de verdad.** El showcase usa `provideZonelessChangeDetection()` y
   `polyfills: []`; `zone.js` se eliminó de las dependencias y del lockfile. Se
   ahorran 35.9 kB sin comprimir (11.6 kB brotli) y desaparece el parcheo global
   de APIs asíncronas. Los componentes de la librería usan `OnPush`, signals y
   `markForCheck()` explícito, así que no dependían de zone.
2. **El modal ya no arrastra `@angular/forms`.** `shk-modal` usaba
   `instanceof FormControl/FormGroup` solo para recorrer errores y marcar
   controles como tocados. Ahora comprueba la forma del control (interfaz
   estructural `FormControlLike`) y no importa el paquete en runtime. Eso saca
   ~52 kB de `main` en cualquier app que use el modal sin formularios.
3. **CSS sin duplicar el baseline.** El showcase importa `tokens.css` y deja que
   Tailwind 4 genere las utilidades de las plantillas de la librería mediante
   `@source` (`source(none)` + dos `@source` explícitos). Antes se importaba
   `theme.css`, que incluye `baseline.css` (68.5 kB de utilidades ya compiladas),
   y Tailwind volvía a emitir parte de ellas. Resultado: −52 kB de CSS
   (−40.5 % sin comprimir, −36.7 % gzip).

   El CSS brotli apenas baja porque el contenido duplicado era muy compresible;
   la ganancia real está en el parseo y en el tamaño sin comprimir.

4. **Peers opcionales.** `@lucide/angular`, `@jsverse/transloco` y `chart.js`
   pasan a `peerDependenciesMeta.optional`. La entrada raíz del paquete está
   vacía, así que cada componente se importa por su subpath y solo exige los
   peers que realmente usa.

## Librería: v1.13.18 vs 2.0

| Métrica                     | 1.13.18 |  2.0 (esta iteración) |
| --------------------------- | ------: | --------------------: |
| Tarball                     | 369,765 B |             334,556 B |
| Ficheros                    |      81 |                    88 |
| JS (fesm, sin comprimir)    | 855,830 B |             756,196 B |
| JS gzip                     | 155,530 B |             126,899 B |
| CSS (sin comprimir)         |  15,472 B |              91,209 B |
| CSS gzip                    |   3,120 B |              15,190 B |

El CSS crece porque la 2.0 deja de depender de Tailwind: el paquete incluye el
baseline generado (68.5 kB, 9.6 kB gzip) para que el consumidor no necesite
Tailwind. Aun así el tarball es un 9.5 % más pequeño y el JS un 11.6 % más
pequeño que en 1.13.18.

### Entradas CSS publicadas

| Entrada      | Contenido                                        |          Raw |         Gzip |
| ------------ | ------------------------------------------------ | -----------: | -----------: |
| `tokens.css` | variables `--shk-*`, dark mode y utilidades `_shk-*` | 16,264 B | 3,372 B |
| `baseline.css` | snapshot de utilidades Tailwind usado por las plantillas | 68,550 B | 9,609 B |
| `theme.css`  | `@import` de `tokens.css` + `baseline.css`        |      825 B |       381 B |

Quien ya compila esas utilidades (por ejemplo una app Tailwind 4 que escanea la
librería) puede importar `tokens.css` y ahorrarse el baseline.

## Signal Forms: coste

Los componentes `shk-knob` y `shk-toggle` implementan los contratos
`FormValueControl<number>` y `FormCheckboxControl` mediante `import type`, así
que **no añaden código runtime a la librería**. En el showcase, la demo con
`[formField]` vive en las páginas lazy de Knob y Toggle y comparte un chunk de
~41 kB (9 kB brotli) que no entra en la carga inicial.

## Cómo reproducir

```bash
# 1. Build de producción con estadísticas
pnpm build:showcase:stats

# 2. Tabla de tamaños (initial + lazy)
pnpm measure

# 3. Solo JSON, para comparar entre commits
node scripts/measure-bundle.mjs --json

# 4. Tarball de la librería
pnpm build
cd dist/ui-components && npm pack
```

Para comparar dos commits, guarda la salida JSON de cada uno y difiere los
campos `initial.raw`, `initial.brotli` y `lazy.raw`.

## Próximas mediciones

- Lighthouse en CI (LCP, TBT, CLS) con throttling móvil.
- Presupuesto de bundle en `angular.json` ajustado a las cifras actuales
  (hoy el límite es 1.5 MB, muy por encima de los 823 kB reales).
- Analizar el peso de `@lucide/angular` (~447 kB sin comprimir en `main`):
  es el mayor módulo del bundle inicial y el principal candidato a dividir por
  iconos o a cargar bajo demanda.
