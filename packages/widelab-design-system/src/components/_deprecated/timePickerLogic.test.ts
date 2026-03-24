import { describe, expect, it } from 'vitest';

import { generateTimePickerSteps } from './timePickerLogic';

describe('generateTimePickerSteps', () => {
  it('should generate correct steps with default parameters', () => {
    const result = generateTimePickerSteps();
    expect(result.length).toBe(96); // 24 hours * 4 steps per hour (15-minute intervals)
    expect(result[0]).toBe('00:00');
    expect(result[result.length - 1]).toBe('23:45');
  });

  it('should generate correct steps with custom parameters', () => {
    const min = '07:00';
    const max = '19:00';
    const interval = 30;
    const result = generateTimePickerSteps({ min, max, interval });
    expect(result.length).toBe(25); // 12 hours * 2 steps per hour (30-minute intervals) + 1 (including 19:00)
    expect(result[0]).toBe('07:00');
    expect(result[result.length - 1]).toBe('19:00');
  });

  it('should not return max if mode equals "from"', () => {
    const min = '07:00';
    const max = '19:00';
    const interval = 30;
    const result = generateTimePickerSteps({ min, max, interval, mode: 'from' });
    expect(result.length).toBe(24);
    expect(result[0]).toBe('07:00');
    expect(result[result.length - 1]).toBe('18:30');
  });

  it('should not return min if mode equals "to"', () => {
    const min = '07:00';
    const max = '19:00';
    const interval = 30;
    const result = generateTimePickerSteps({ min, max, interval, mode: 'to' });
    expect(result.length).toBe(24);
    expect(result[0]).toBe('07:30');
    expect(result[result.length - 1]).toBe('19:00');
  });

  it('should generate an empty array if min is greater than max', () => {
    const min = '20:00';
    const max = '10:00';
    const interval = 15;
    const result = generateTimePickerSteps({ min, max, interval });
    expect(result.length).toBe(0);
  });
});
