import { useState } from 'react'

// Both modes show the same text. Live hides the Markdown marks and adds the formatting.
const M = ({ children }) => <span className="note-demo-mark">{children}</span>

export default function NotesDemo() {
  const [mode, setMode] = useState('Live')
  return (
    <div className="live-demo note-demo">
      <div className="note-demo-head">
        Note
        <div className="note-demo-modes" role="group" aria-label="Editor mode">
          {['Live', 'Source'].map((name) => (
            <button key={name} type="button" className={mode === name ? 'is-active' : ''}
              aria-pressed={mode === name} onClick={() => setMode(name)}>{name}</button>
          ))}
        </div>
      </div>
      <div className={`note-demo-text is-${mode.toLowerCase()}`}>
        <div className="note-demo-heading"><M>## </M>First steps on the Moon</div>
        <div>
          <M>**</M><strong>Neil Armstrong</strong><M>**</M> stepped onto the surface
          at <M>==</M><span className="note-demo-highlight">2:56 UTC on July 21</span><M>==</M>, more than six hours
          after <M>[</M><span className="note-demo-link">Apollo 11</span><M>](https://www.nasa.gov/mission/apollo-11/)</M> landed.
        </div>
        <div className="note-demo-quote"><M>&gt; </M>That&rsquo;s one small step for man, one giant leap for mankind.</div>
        <div className="note-demo-task"><M>- [x] </M><span className="note-demo-check" aria-hidden="true" />Plant the flag</div>
        <div className="note-demo-task"><M>- [x] </M><span className="note-demo-check" aria-hidden="true" />Collect rock samples</div>
      </div>
    </div>
  )
}
