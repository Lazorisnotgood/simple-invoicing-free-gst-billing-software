import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SupplierNoteFields from './SupplierNoteFields';

const props = { number: 'CN-1', date: '2026-12-10', maxDate: '2026-12-17', onNumberChange: () => {}, onDateChange: () => {} };

describe('SupplierNoteFields (issue 1831)', () => {
  it('marks nothing while there is no error, and offers no day after today', () => {
    const html = renderToStaticMarkup(<SupplierNoteFields {...props} errors={{}} />);
    expect(html).not.toContain('aria-invalid');
    expect(html).not.toContain('field-error');
    expect(html).toContain('max="2026-12-17"');
  });

  it.each([
    ['number', 'Enter the number on their credit note.'],
    ['date', 'Enter a date.'],
  ])('shows the %s error under its own field and ties the two together', (field, text) => {
    const html = renderToStaticMarkup(<SupplierNoteFields {...props} errors={{ [field]: text }} />);
    const id = `credit-note-supplier-${field}`;
    expect(html.match(/aria-invalid="true"/g)).toHaveLength(1);
    expect(html).toMatch(new RegExp(`<input id="${id}"[^>]*aria-describedby="${id}-error"`));
    expect(html).toMatch(new RegExp(`<p class="field-error" id="${id}-error" role="alert"[^>]*>${text}</p>`));
  });
});
