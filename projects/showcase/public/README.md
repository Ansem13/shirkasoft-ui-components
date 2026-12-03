# Shirkasoft UI Components — Showcase y notas de la versión 2.0

Este repositorio contiene el **showcase desplegado** de
[Shirkasoft UI Components](https://www.npmjs.com/package/shirkasoft-ui-components):
la aplicación Angular que sirve de documentación viva de la librería.

- **Showcase online:** <https://ui-library.shirkasoft.com/>
- **Código fuente:** <https://github.com/Ansem13/shirkasoft-ui-components>
- **Paquete npm:** <https://www.npmjs.com/package/shirkasoft-ui-components>

> Este README se genera con el build del showcase y se publica junto a la web,
> así que el changelog siempre corresponde a la versión desplegada.

| Versión   | Angular | Estado                                         |
| --------- | ------- | ---------------------------------------------- |
| `2.x`     | 22.3+   | Activa — `latest` / `@ng22` (desde 2.0.0)      |
| `1.x`     | 21.2+   | Activa — `@ng21` (desde 1.4.0, mismas novedades) |
| `0.x`     | 18-20   | Histórica                                      |

> Las versiones `1.13.16`–`1.13.18` y `1.14.0` se publicaron por error de
> numeración y están obsoletas: la línea 1.x continúa en `1.4.0` (`@ng21`).

---

## Novedades generales de la 2.0

### Plataforma

- **Angular 22.3** y TypeScript 6 con el nuevo pipeline de build.
- **Zoneless real**: el showcase usa `provideZonelessChangeDetection()` y
  `polyfills: []`; `zone.js` ya no es dependencia.
- **Sin Tailwind como dependencia.** La librería compila su propio CSS y publica
  `baseline.css` (snapshot de las utilidades que usan las plantillas), de modo
  que el consumidor no necesita Tailwind. La web del showcase sí usa Tailwind 4
  como código de aplicación.
- **Angular 22.3 en el showcase**: `provideBrowserGlobalErrorListeners()`,
  `withErrorBoundaries()` con componente de error, `withViewTransitions()`,
  `@defer (on viewport; prefetch on idle)` en Chart y `@for` en la navegación.

### Formularios

- **Signal Forms en los siete controles de formulario**: `shk-text-field`,
  `shk-select`, `shk-date-picker`, `shk-price-input`, `shk-file-upload`,
  `shk-knob` y `shk-toggle` pueden enlazarse con `[formField]` además de con
  `ControlValueAccessor`. Los contratos se importan con `import type`: coste
  runtime cero.

```html
<shk-text-field [formField]="profileForm.name" label="Nombre" />
<shk-toggle [formField]="profileForm.notifications" label="Avisos" />
<shk-file-upload [formField]="profileForm.files" accept="image/*" />
```

### Temas

- **Cuatro temas**: `default` (esmeralda), `ocean`, `violet` y `sunset`.
  Se ha retirado el tema `rose` para reservar el rojo a los estados de peligro.
- **`ShkThemeService` + `provideShkTheme()`** en la entrada
  `shirkasoft-ui-components/theme`: persiste únicamente el nombre del tema
  (`shk-theme`) y el esquema (`shk-scheme`) en `localStorage`; los colores son
  custom properties CSS, no estado de JavaScript.
- El tema se aplica con el atributo `data-shk-theme` en `<html>` y el modo
  oscuro con la clase `.dark`. Cambiar de tema no re-renderiza componentes.

```html
<html data-shk-theme="ocean">
```

```css
@import 'shirkasoft-ui-components/theme.css';
@import 'shirkasoft-ui-components/themes/ocean.css';

/* Marca propia: sobrescribe las mismas variables */
:root {
  --shk-primary-500: #0ea5e9;
  --shk-primary-600: #0284c7;
}
```

### Iconos y rendimiento

- Los iconos dejan de ser componentes de `@lucide/angular`: se publican como
  **datos SVG** en `shirkasoft-ui-components/icons` y se pintan con
  `ShkIconDirective` (`<svg [shkIcon]="icon">`). `@lucide/angular` ya no es un
  peer dependency.
- La carga inicial del showcase pasa de **952 kB a 500 kB** sin comprimir
  (−47.4 %) y de 145 kB a 122 kB en brotli. `main` baja de 788 kB a 425 kB.
- El modal ya no arrastra `@angular/forms` en runtime.
- Presupuesto de bundle en CI: 900 kB (warning) / 1 MB (error).
- **Lighthouse CI** (`lighthouserc.json` + workflow) con umbrales de LCP, CLS y
  TBT, y `pnpm lighthouse` para ejecutarlo en local.
- **pnpm 12.25.1** fijado con `packageManager` y lockfile regenerado.

---

## Changelog por componente

| Componente        | Novedades de la 2.0 |
| ----------------- | ------------------- |
| **TextField**     | Contrato `FormValueControl<string>` (`[formField]`, `touch` en blur). Mantiene CVA, modo búsqueda, textarea, decimales y mensajes de error localizados. |
| **Toggle**        | Contrato `FormCheckboxControl`; modos `toggle` y `checkbox`, tamaños y estados deshabilitado/error. |
| **Select**        | Contrato `FormValueControl<any>`; búsqueda con debounce, paginación, multiselección, entradas personalizadas, opción vacía y dropdown en portal. |
| **DatePicker**    | Contrato `FormValueControl<string \| null>`; fecha única o rango, `valueFormat` configurable, mínimo/máximo, entrada manual y panel localizado. |
| **PriceInput**    | Contrato `FormValueControl<number \| null>`; moneda o porcentaje, `min`/`max` opcionales, redondeo y formato al perder el foco. |
| **FileUpload**    | Contrato `FormValueControl<File[]>`; drag & drop, previsualización de imágenes, validación de tipo/tamaño, límite de archivos y archivos existentes. |
| **Table**         | Severidad por campo del payload, modo servidor, ordenación, selección, acciones de fila/cabecera y plantillas por columna. |
| **Modal**         | Fuera `@angular/forms` en runtime (interfaz estructural); tamaños, posiciones, cierre por teclado y `ModalService`. |
| **Notification**  | Servicio con posiciones, variantes y autocierre; montaje único en el layout. |
| **ConfirmDialog** | Servicio con variantes, textos configurables y cierre por teclado. |
| **Chart**         | `chart.js` sigue siendo peer opcional; en el showcase se carga con `@defer (on viewport; prefetch on idle)` para no entrar en la carga inicial. |
| **Tooltip**       | Posiciones, modos `hover` y `fixed`, retardo y contenido proyectado. |
| **Sidebar**       | Iconos por dato SVG, grupos expandibles, badges, separadores, items deshabilitados, tooltips en modo colapsado y off-canvas por debajo de 1024 px. |
| **RailSidebar**   | Rail colapsado con tooltips, secciones, selector de idioma y badge de notificaciones. |
| **Timeline**      | Iconos de proveedor desde datos SVG, alineaciones, marcadores con degradado, acciones por ítem y subítem, precios y metadatos. |
| **Fieldset**      | Leyenda, colapsable con iconos configurables, badge, acciones de cabecera y plantillas personalizadas. |
| **Wizard**        | Pasos con validación, navegación, contenido proyectado y estado completado. |
| **Skeleton**      | Formas texto/círculo/rectángulo, tamaños, radios y animaciones `pulse`/`wave`. |
| **Tag**           | Severidades, icono por nombre, redondeo, estilos y contenido proyectado. |
| **Button**        | Severidades, tamaños, `loading`, icono por nombre y variantes outlined/text. |
| **Knob**          | Contrato `FormValueControl<number>`; arrastre y teclado, rango, paso, colores y `[(value)]`. |
| **Loading**       | `shk-loading-spinner`, `shk-loading-bar`, `shk-loading-dots` y `shk-loading-overlay` con tamaños y etiquetas. |
| **Tabs**          | `shk-tabs` + `shk-tablist` + `shk-tab` + `shk-tabpanel`, scroll horizontal y navegación por teclado. |
| **Breadcrumb**    | Items manuales o desde `BreadcrumbService`, separadores configurables e integración con el router. |

---

## Inicio rápido

```bash
pnpm add shirkasoft-ui-components
```

```css
/* styles.css */
@import 'shirkasoft-ui-components/theme.css';
```

```typescript
import { provideShkTheme } from 'shirkasoft-ui-components/theme';

export const appConfig: ApplicationConfig = {
  providers: [provideShkTheme({ defaultTheme: 'ocean', defaultScheme: 'system' })],
};
```

```typescript
import { ButtonComponent } from 'shirkasoft-ui-components/button';
```

La entrada raíz está vacía a propósito: cada componente se importa por su
subpath y solo arrastra sus peers (`@jsverse/transloco` y `chart.js` son
opcionales).

## Documentación completa

La referencia de API, las tablas de inputs/outputs y las guías de temas,
formularios e iconos están en el README del repositorio fuente:

<https://github.com/Ansem13/shirkasoft-ui-components#readme>

## Desarrollo del showcase

```bash
pnpm install
pnpm build          # librería
pnpm serve          # showcase en local
pnpm build:showcase:stats
pnpm measure        # tamaños de la carga inicial y chunks lazy
pnpm lighthouse     # auditoría Lighthouse sobre el build
```
