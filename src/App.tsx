import { useState } from 'react';
import { edits, original, proof } from './proof';
export function App() {
  const [fixes, setFixes] = useState(original);
  const [before, setBefore] = useState(false);
  const current = proof(before ? original : fixes);
  const base = proof(original);
  return (
    <main>
      <header>
        <small>Print clinic</small>
        <h1>Poster Surgeon</h1>
        <p>Give a struggling gig poster three considered edits.</p>
      </header>
      <section
        className="panel"
        style={{
          background: 'rgb(240,240,240)',
          borderTop: '12px solid #502b62',
          color: current.ink,
        }}
      >
        <p>FRIDAY / NOV 13 / 20:00</p>
        <h2 style={{ fontSize: 'clamp(2.4rem,9vw,6.6rem)', letterSpacing: '-.06em' }}>
          Velvet Static
        </h2>
        <p
          style={{
            maxWidth: current.measure + 'ch',
            lineHeight: current.leading,
            fontFamily: 'Georgia, serif',
            fontSize: '1.2rem',
          }}
        >
          Downstairs at the Violet Room, a four-piece ensemble plays late-night songs for
          detuned radios and tired dancers. Doors open an hour before the first set.
        </p>
      </section>
      <section className="panel">
        <h2>Proof corrections</h2>
        <div className="row">
          {edits.map((edit, i) => (
            <button
              key={edit}
              disabled={fixes[i]}
              onClick={() => {
                setBefore(false);
                setFixes(fixes.map((v, j) => v || i === j));
              }}
            >
              {edit}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {fixes.filter(Boolean).length} of 3 edits · Ink contrast {base.contrast} →{' '}
          {current.contrast}:1 · Line limit {base.measure} → {current.measure} ch · Leading{' '}
          {base.leading} → {current.leading}×
        </p>
        <div className="row">
          <button onClick={() => setBefore(!before)}>
            {before ? 'View edited proof' : 'View original proof'}
          </button>
          <button
            onClick={() => {
              setFixes(original);
              setBefore(false);
            }}
          >
            Reset proof
          </button>
        </div>
      </section>
    </main>
  );
}
