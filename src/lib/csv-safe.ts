/**
 * Spreadsheet-safe export cells.
 *
 * Values that come from learners (names, nicknames, school, class) are
 * attacker-controlled. A cell starting with = + - @ (or a tab / carriage
 * return) is evaluated as a formula by Excel, Sheets and LibreOffice, so we
 * prefix such cells with an apostrophe to force them to be read as text.
 */
const FORMULA_TRIGGER = /^[\s]*[=+\-@]|^[\t\r]/;

export function neutralizeCell(value: unknown): string {
  const text = value === null || value === undefined ? '' : String(value);
  return FORMULA_TRIGGER.test(text) ? `'${text}` : text;
}

/** One CSV cell: formula-neutralised, always quoted, inner quotes doubled. */
export function csvCell(value: unknown): string {
  return `"${neutralizeCell(value).replace(/"/g, '""')}"`;
}

/** One tab-separated cell: formula-neutralised, no tabs or line breaks. */
export function tsvCell(value: unknown): string {
  return neutralizeCell(value).replace(/[\t\r\n]+/g, ' ');
}
