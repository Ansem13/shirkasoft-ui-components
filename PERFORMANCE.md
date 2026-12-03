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

> Limitación: en el entorno de desarrollo no hay Chromium ni throttling de red,
> así que las cifras de bytes y módulos son medidas, mientras que LCP/TBT/CLS se
> validan con Lighthouse CI (`pnpm lighthouse`, workflow `lighthouse.yml`).

## Showcase: antes vs. después

Antes = commit `b267682` (release 2.0.0). Después = estado final de la 2.0.

| Métrica (initial) |          Antes |        Después |     Δ |      Δ % |
| ----------------- | -------------: | -------------: | ----: | -------: |
| Sin comprimir     |        952,439 |        500,536 | −451,903 |  −47.4 % |
| gzip -9           |        177,694 |        141,153 |  −36,541 |  −20.6 % |
| brotli            |        145,390 |        121,890 |  −23,500 |  −16.2 % |
| CSS               |        128,296 |         75,971 |  −52,325 |  −40.8 % |
| CSS gzip          |         19,974 |         12,589 |   −7,385 |  −37.0 % |
| CSS brotli        |         10,648 |         10,559 |      −89 |   −0.8 % |
| `main` JS         |        788,267 |        424,565 | −363,702 |  −46.1 % |
| `main` brotli     |        123,097 |        111,331 |  −11,766 |   −9.6 % |
| `polyfills`       |         35,876 |              0 |  −35,876 |   −100 % |

Chunks lazy: **34** ficheros, 787,350 B sin comprimir (236,900 B gzip,
209,830 B brotli). El más grande es `chart.js` (210.6 kB), que solo se descarga
al entrar en la página de Chart.

### Qué se optimizó

1. **Zoneless de verdad.** El showcase usa `provideZonelessChangeDetection()` y
   `polyfills: []`; `zone.js` se eliminó de las dependencias y del lockfile. Se
   ahorran 35.9 kB sin comprimir (11.6 kB brotli) y desaparece el parcheo global
   de APIs asíncronas. Los componentes de la librería usan `OnPush`, signals y
   `markForCheck()` explícito, así que no dependían de zone.
2. **Iconos como datos, no como componentes.** `@lucide/angular` declaraba un
   componente Angular con plantilla por cada icono (133 iconos ≈ 447 kB dentro
   de `main`). Ahora `pnpm build:icons` extrae los `node` de Lucide a SVG plano
   (`shirkasoft-ui-components/icons`) y `ShkIconDirective` los pinta sobre el
   `<svg>`. Mismo resultado visual, sin plantillas por icono y sin peer de
   iconos. `main` pasa de 752.0 kB a 424.6 kB sin comprimir.
3. **El modal ya no arrastra `@angular/forms`.** `shk-modal` usaba
   `instanceof FormControl/FormGroup` solo para recorrer errores y marcar
   controles como tocados. Ahora comprueba la forma del control (interfaz
   estructural `FormControlLike`) y no importa el paquete en runtime. Eso saca
   ~52 kB de `main` en cualquier app que use el modal sin formularios.
4. **CSS sin duplicar el baseline.** El showcase importa `tokens.css` y deja que
   Tailwind 4 genere las utilidades de las plantillas de la librería mediante
   `@source` (`source(none)` + dos `@source` explícitos). Antes se importaba
   `theme.css`, que incluye `baseline.css` (68.5 kB de utilidades ya compiladas),
   y Tailwind volvía a emitir parte de ellas. Resultado: −52 kB de CSS
   (−40.8 % sin comprimir, −36.9 % gzip).

   El CSS brotli apenas baja porque el contenido duplicado era muy compresible;
   la ganancia real está en el parseo y en el tamaño sin comprimir.
5. **Presupuesto realista.** `angular.json` baja el budget de `initial` de
   1.5 MB a **900 kB (warning) / 1 MB (error)**, por encima de los 500 kB
   actuales pero con margen suficiente para detectar regresiones.
6. **Peers opcionales.** `@jsverse/transloco` y `chart.js` siguen siendo peers
   opcionales; `@lucide/angular` deja de serlo porque ya no se consume. La
   entrada raíz del paquete está vacía, así que cada componente se importa por su
   subpath y solo exige los peers que realmente usa.

## Librería: v1.13.18 vs 2.0

| Métrica                  | 1.13.18 | 2.0 (final) |
| ------------------------ | ------: | ----------: |
| Tarball                  | 369,765 |     366,791 |
| Ficheros                 |      81 |         118 |
| JS (fesm, sin comprimir) | 855,830 |     797,339 |
| JS gzip                  | 155,530 |     119,532 |
| CSS (sin comprimir)      |  15,472 |      89,639 |
| CSS gzip                 |   3,120 |      13,820 |

El JS crece en crudo respecto al corte anterior (756,196 → 797,339) por los
datos de los 108 iconos, pero **gzip baja** (126,899 → 119,532, −5.8 %): el SVG
comprime mucho mejor que 108 componentes con sus plantillas. El CSS sigue
incluyendo el baseline generado (68.5 kB, 9.6 kB gzip) para que el consumidor no
necesite Tailwind.

### Entradas CSS publicadas

| Entrada        | Contenido                                                |      Raw |   Gzip |
| -------------- | -------------------------------------------------------- | -------: | -----: |
| `tokens.css`   | variables `--shk-*`, dark mode y utilidades `_shk-*`      | 16,264 B | 3,372 B |
| `baseline.css` | snapshot de utilidades Tailwind usado por las plantillas  | 68,550 B | 9,609 B |
| `theme.css`    | `@import` de `tokens.css` + `baseline.css`                |    825 B |   381 B |

Quien ya compila esas utilidades (por ejemplo una app Tailwind 4 que escanea la
librería) puede importar `tokens.css` y ahorrarse el baseline.

## Signal Forms: coste

Los siete controles (`knob`, `toggle`, `text-field`, `select`, `date-picker`,
`price-input` y `file-upload`) implementan los contratos de Signal Forms
mediante `import type`, así que **no añaden código runtime a la librería**. En
el showcase, las demos con `[formField]` viven en las páginas lazy y comparten
los chunks de esas rutas: no entran en la carga inicial.

## Temas: coste

Un cambio de tema solo escribe `data-shk-theme` en `<html>`; los colores son
custom properties CSS, así que no se re-renderiza ningún componente ni se
descarga nada nuevo. `ShkThemeService` persiste únicamente el **nombre** del
tema y el esquema en `localStorage`:

| Clave        | Valor                             |
| ------------ | --------------------------------- |
| `shk-theme`  | `default`, `ocean`, `violet`, `sunset` (o el que registres) |
| `shk-scheme` | `light`, `dark`, `system`         |

Los colores viven en CSS, no en JS: `tokens.css` define los valores base en
`:root` y `.dark`, y cada pack los redefine bajo `[data-shk-theme='...']` (más
`html.dark[data-shk-theme='...']` para superficies oscuras). Para una marca
propia basta con sobrescribir las mismas variables en el CSS de la app.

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

# 5. Lighthouse sobre el build (requiere Chrome)
pnpm lighthouse

# 6. Regenerar los datos de iconos desde Lucide
pnpm build:icons
```

Para comparar dos commits, guarda la salida JSON de cada uno y difiere los
campos `initial.raw`, `initial.brotli` y `lazy.raw`.

## Próximas mediciones

- Umbrales de Lighthouse más estrictos cuando haya historial estable en CI.
- Evaluar `@defer` en más rutas pesadas (chart ya lo usa con
  `on viewport` + `prefetch on idle`).
- Medir el coste de los packs de tema en apps reales (cada pack son ~1 kB).
