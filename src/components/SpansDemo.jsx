import { useState } from 'react'
import SpansCanvas from './SpansCanvas'

const relations = {
  Branch: ['byzantine', 'trebizond', 'latin'],
  Extend: ['byzantine', 'nicaea', 'restored'],
  Merge: ['latin', 'restored'],
}

export default function SpansDemo() {
  const [active, setActive] = useState('Branch')
  return (
    <div className="live-demo">
      <div className="demo-tabs" role="group" aria-label="Span relationship">
        {Object.keys(relations).map((name) => (
          <button key={name} type="button" className={active === name ? 'is-active' : ''}
            aria-pressed={active === name} onClick={() => setActive(name)}>{name}</button>
        ))}
      </div>
      <SpansCanvas lit={relations[active]} />
    </div>
  )
}
