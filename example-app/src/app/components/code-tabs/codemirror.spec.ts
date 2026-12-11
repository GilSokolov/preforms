import { foldAll, foldable, foldedRanges } from '@codemirror/language';
import { createViewer } from './codemirror';

describe('createViewer', () => {
  const code = 'function add(a: number, b: number) {\n  return a + b;\n}\n';

  it('shows the code read-only, under a name', () => {
    const view = createViewer(document.body, code, 'typescript', 'Form');

    expect(view.state.doc.lines).toBe(3);
    expect(view.state.readOnly).toBe(true);
    expect(view.contentDOM.getAttribute('aria-label')).toBe('Form code');
    view.destroy();
  });

  it('folds a block', () => {
    const view = createViewer(document.body, code, 'typescript', 'Form');
    const line = view.state.doc.line(1);

    expect(foldable(view.state, line.from, line.to)).not.toBeNull();
    foldAll(view);

    expect(foldedRanges(view.state).size).toBe(1);
    view.destroy();
  });
});
