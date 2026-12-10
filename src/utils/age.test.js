import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAge } from './age';

describe('getAge', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 15));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('повертає null, якщо дата заповнена не повністю', () => {
    expect(getAge('', '', '')).toBeNull();
    expect(getAge('1', '', '2000')).toBeNull();
    expect(getAge('', '0', '2000')).toBeNull();
    expect(getAge('1', '0', '')).toBeNull();
  });

  it('повертає null для неіснуючої дати (31 лютого)', () => {
    expect(getAge('31', '1', '2000')).toBeNull();
  });

  it('рахує вік, якщо день народження вже був цього року', () => {
    expect(getAge('1', '0', '2000')).toBe(26);
  });

  it('рахує вік, якщо день народження ще не настав', () => {
    expect(getAge('20', '11', '2000')).toBe(25);
  });

  it('рахує вік у сам день народження', () => {
    expect(getAge('15', '5', '2000')).toBe(26);
  });

  it('рахує вік, якщо місяць той самий, але день пізніше', () => {
    expect(getAge('20', '5', '2000')).toBe(25);
  });

  it('приймає й числа, не лише рядки', () => {
    expect(getAge(1, 0, 2000)).toBe(26);
  });
});
