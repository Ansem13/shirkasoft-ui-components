/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { describe, expect, it } from 'vitest';

import {
  type ShkChartThemeColors,
  cloneChartConfig,
  mergeChartOptions,
  themeChartData,
  themeChartOptions,
} from './chart.utils';

const COLORS: ShkChartThemeColors = {
  text: '#111111',
  muted: '#777777',
  border: '#dddddd',
  primary: '#10b981',
  tooltipBg: '#222222',
  tooltipText: '#ffffff',
};

describe('chart utils', () => {
  it('keeps option callbacks when copying', () => {
    const callback = (value: number) => `$${value}`;
    const options = { scales: { y: { ticks: { callback } } } };
    const copy = cloneChartConfig(options);
    expect(copy).not.toBe(options);
    expect(copy.scales.y).not.toBe(options.scales.y);
    expect(copy.scales.y.ticks.callback).toBe(callback);
  });

  it('merges the theme under the user options, which win', () => {
    const callback = (value: number) => `$${value}`;
    const merged = mergeChartOptions(themeChartOptions('bar', COLORS), {
      scales: { y: { ticks: { callback, color: 'red' } } },
    });
    expect(merged.scales.y.ticks.callback).toBe(callback);
    expect(merged.scales.y.ticks.color).toBe('red');
    expect(merged.scales.y.grid.color).toBe('#dddddd');
    expect(merged.scales.x.ticks.color).toBe('#777777');
    expect(merged.plugins.legend.labels.color).toBe('#777777');
  });

  it('colors only the series without their own colors', () => {
    const data = {
      labels: ['a', 'b'],
      datasets: [{ data: [1, 2] }, { data: [3, 4], borderColor: 'red', backgroundColor: 'pink' }],
    };
    const themed = themeChartData('bar', data, COLORS);
    expect(themed.datasets[0].borderColor).toBe('#10b981');
    expect(themed.datasets[0].backgroundColor).toBeTruthy();
    expect(themed.datasets[1].borderColor).toBe('red');
    expect(themed.datasets[1].backgroundColor).toBe('pink');
    expect(data.datasets[0]).not.toHaveProperty('borderColor');
  });

  it('gives one color per slice to pie charts', () => {
    const themed = themeChartData('pie', { datasets: [{ data: [1, 2, 3] }] }, COLORS);
    expect(themed.datasets[0].backgroundColor).toHaveLength(3);
    expect(themed.datasets[0].backgroundColor[0]).toBe('#10b981');
  });
});
