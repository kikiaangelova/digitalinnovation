import { describe, it, expect } from 'vitest';
import { csvCell, tsvCell, neutralizeCell } from '@/lib/csv-safe';

describe('spreadsheet-safe export cells', () => {
  it('forces formula-looking learner names to plain text', () => {
    for (const bad of ['=HYPERLINK("http://x","y")', '+1+1', '-2+3', '@SUM(A1)', '  =1+1', '\t=1+1']) {
      expect(neutralizeCell(bad).startsWith("'")).toBe(true);
    }
  });

  it('leaves ordinary names and numbers untouched', () => {
    expect(neutralizeCell('Мария Иванова')).toBe('Мария Иванова');
    expect(neutralizeCell(42)).toBe('42');
    expect(neutralizeCell(null)).toBe('');
  });

  it('quotes CSV cells and doubles inner quotes so a name cannot break out of its cell', () => {
    expect(csvCell('Ann "The Boss", Jr')).toBe('"Ann ""The Boss"", Jr"');
    expect(csvCell('=cmd|x')).toBe('"\'=cmd|x"');
  });

  it('keeps TSV cells on one line and in one column', () => {
    expect(tsvCell('a\tb\nc')).toBe('a b c');
    expect(tsvCell('=1+1')).toBe("'=1+1");
  });
});
