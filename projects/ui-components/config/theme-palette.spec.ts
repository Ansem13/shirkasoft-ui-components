/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { describe, expect, it } from 'vitest';

import {
  BUILT_IN_PRESETS,
  customThemeCss,
  defaultDarkPrimaryCss,
  primaryOverrideCss,
  primaryScale,
  primaryScaleDark,
  surfaceVars,
} from './theme-palette';

describe('primaryScale', () => {
  it('uses the base color for 600 and derives the other shades', () => {
    const scale = primaryScale('#db2777');

    expect(scale['--shk-primary-600']).toBe('#db2777');
    expect(scale['--shk-primary-100']).toBe('color-mix(in oklab, #db2777 12%, white)');
    expect(scale['--shk-primary-950']).toBe('color-mix(in oklab, #db2777 36%, black)');
  });

  it('keeps the decorative accent in the theme color', () => {
    const scale = primaryScale('#2563eb');

    expect(scale['--shk-emerald-400']).toBe(scale['--shk-primary-400']);
    expect(scale['--shk-emerald-600']).toBe('#2563eb');
  });
});

describe('primaryScaleDark', () => {
  it('darkens the light shades and lightens the text ones', () => {
    const scale = primaryScaleDark('#db2777');

    // Backgrounds: dark tints instead of the light ones of the light scale.
    expect(scale['--shk-primary-100']).toBe('color-mix(in oklab, #db2777 20%, black)');
    // Text/hover: light enough over a dark surface.
    expect(scale['--shk-primary-300']).toBe('color-mix(in oklab, #db2777 52%, white)');
    expect(scale['--shk-primary-700']).toBe('color-mix(in oklab, #db2777 86%, white)');
    // Buttons keep the brand color so white text stays readable.
    expect(scale['--shk-primary-600']).toBe('#db2777');
  });

  it('differs from the light scale on every background shade', () => {
    const light = primaryScale('#0d9488');
    const dark = primaryScaleDark('#0d9488');

    for (const shade of [50, 100, 200, 300, 400, 500, 700, 800, 900, 950]) {
      expect(dark[`--shk-primary-${shade}`]).not.toBe(light[`--shk-primary-${shade}`]);
    }
  });
});

describe('BUILT_IN_PRESETS', () => {
  it('ships the corporate pack with its hand-tuned scales', () => {
    const corporate = BUILT_IN_PRESETS.find((preset) => preset.name === 'corporative');

    expect(corporate).toBeDefined();
    expect(corporate!.label).toBe('Corporative');
    expect(corporate!.labelKey).toBe('theme.presets.corporative');
    expect(corporate!.primary).toBe('#2a3f8b');
    expect(corporate!.surface).toBe('slate');
    expect(corporate!.vars?.['--shk-primary-600']).toBe('#2a3f8b');
    expect(corporate!.darkVars?.['--shk-primary-600']).toBe('#4a6ad4');
  });

  it('generates the corporate CSS with both scales', () => {
    const corporate = BUILT_IN_PRESETS.find((preset) => preset.name === 'corporative')!;
    const css = customThemeCss('corporative', corporate, 'data-shk-theme');

    expect(css).toContain("[data-shk-theme='corporative'] {");
    expect(css).toContain("html.dark[data-shk-theme='corporative'] {");
    expect(css).toContain('--shk-primary-600: #2a3f8b;');
    expect(css).toContain('--shk-primary-600: #4a6ad4;');
    // Slate surfaces in light mode and the reversed scale in dark mode.
    expect(css).toContain('--shk-surface-50: #f8fafc;');
    expect(css).toContain('--shk-surface-50: #0f172a;');
  });
});

describe('customThemeCss', () => {
  it('emits a light rule and its dark counterpart', () => {
    const ocean = BUILT_IN_PRESETS.find((preset) => preset.name === 'ocean');
    const css = customThemeCss('ocean', ocean!, 'data-shk-theme');

    expect(css).toContain("[data-shk-theme='ocean'] {");
    expect(css).toContain("html.dark[data-shk-theme='ocean'] {");
    // The hand-tuned scale of the pack wins over the generated one.
    expect(css).toContain('--shk-primary-600: #0284c7;');
    // The dark rule always carries a primary scale.
    expect(css).toContain('--shk-primary-100: color-mix(in oklab, #0284c7 20%, black);');
  });

  it('builds the surfaces from the palette when the pack declares one', () => {
    const css = customThemeCss(
      'marca',
      { primary: '#2563eb', surface: 'stone' },
      'data-shk-theme',
    );

    expect(css).toContain('--shk-surface-50: #fafaf9;');
    expect(css).toContain('--shk-surface-900: #1c1917;');
    // Dark surfaces are the reversed scale.
    expect(css).toContain('--shk-surface-50: #1c1917;');
  });
});

describe('surfaceVars', () => {
  it('reverses the scale in dark mode', () => {
    const light = surfaceVars('slate');
    const dark = surfaceVars('slate', true);

    expect(light['--shk-surface-50']).toBe('#f8fafc');
    expect(dark['--shk-surface-50']).toBe('#0f172a');
    expect(dark['--shk-surface-900']).toBe('#f8fafc');
  });
});

describe('defaultDarkPrimaryCss', () => {
  it('gives the default theme a dark primary scale', () => {
    const css = defaultDarkPrimaryCss();

    expect(css.startsWith('html.dark {')).toBe(true);
    expect(css).toContain('--shk-primary-100: color-mix(in oklab, #059669 20%, black);');
  });
});

describe('primaryOverrideCss', () => {
  it('out-ranks the theme packs in both schemes', () => {
    const css = primaryOverrideCss('#db2777');

    expect(css).toContain('html[data-shk-primary][data-shk-primary] {');
    expect(css).toContain('html.dark[data-shk-primary][data-shk-primary] {');
    expect(css).toContain('--shk-primary-600: #db2777;');
    expect(css).toContain('--shk-primary-100: color-mix(in oklab, #db2777 20%, black);');
  });
});
