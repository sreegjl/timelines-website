import { useState } from 'react'

// A small working copy of the app's custom properties: the left panel's tabs and the right panel.
// A field value that is another item's id shows as a link to it.

const icons = {
  characters: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" /></>,
  locations: <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  artifacts: <><path d="M10.5 3 8 9l4 13 4-13-2.5-6" /><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z" /><path d="M2 9h20" /></>,
  arcs: <><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></>,
}

const Icon = ({ name }) => <svg viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>

const properties = [
  { id: 'characters', name: 'Characters' },
  { id: 'locations', name: 'Locations' },
  { id: 'artifacts', name: 'Artifacts' },
  { id: 'arcs', name: 'Story Arcs' },
]

const BLUE = '#55799f'
const RED = '#9c5450'
const GREEN = '#6d8a5e'
const GOLD = '#a8803a'
const PURPLE = '#7d6a97'

const items = {
  odysseus: { property: 'characters', name: 'Odysseus', color: BLUE, fields: { role: 'King of Ithaca', home: 'ithaca', side: 'Greeks' } },
  achilles: { property: 'characters', name: 'Achilles', color: BLUE, fields: { role: 'Warrior', home: 'phthia', side: 'Greeks' } },
  penelope: { property: 'characters', name: 'Penelope', color: BLUE, fields: { role: 'Queen of Ithaca', home: 'ithaca' } },
  hector: { property: 'characters', name: 'Hector', color: RED, fields: { role: 'Prince of Troy', home: 'troy', side: 'Trojans' } },
  helen: { property: 'characters', name: 'Helen', color: GOLD, fields: { role: 'Queen of Sparta', home: 'sparta' } },

  troy: { property: 'locations', name: 'Troy', color: RED, fields: { region: 'Troad', coordinates: '39.96, 26.24' } },
  ithaca: { property: 'locations', name: 'Ithaca', color: BLUE, fields: { region: 'Ionian Islands', coordinates: '38.37, 20.72' } },
  sparta: { property: 'locations', name: 'Sparta', color: GOLD, fields: { region: 'Laconia', coordinates: '37.08, 22.43' } },
  phthia: { property: 'locations', name: 'Phthia', color: GREEN, fields: { region: 'Thessaly' } },

  horse: { property: 'artifacts', name: 'Trojan Horse', color: GOLD, fields: { 'made by': 'Epeius', 'found in': 'troy' } },
  shield: { property: 'artifacts', name: 'Shield of Achilles', color: BLUE, fields: { 'made by': 'Hephaestus', owner: 'achilles', 'found in': 'troy' } },
  bow: { property: 'artifacts', name: 'Bow of Odysseus', color: GREEN, fields: { owner: 'odysseus', 'found in': 'ithaca' } },
  shroud: { property: 'artifacts', name: 'Shroud of Laertes', color: PURPLE, fields: { 'made by': 'penelope', 'found in': 'ithaca' } },

  causes: { property: 'arcs', name: 'Causes of the War', color: GOLD, fields: { theme: 'Desire', lead: 'helen', 'set in': 'sparta' } },
  wrath: { property: 'arcs', name: 'Wrath of Achilles', color: RED, fields: { theme: 'Pride', lead: 'achilles', 'set in': 'troy' } },
  fall: { property: 'arcs', name: 'Fall of Troy', color: PURPLE, fields: { theme: 'Deception', lead: 'odysseus', 'set in': 'troy' } },
  journey: { property: 'arcs', name: 'Journey Home', color: BLUE, fields: { theme: 'Homecoming', lead: 'odysseus', 'set in': 'ithaca' } },
}

// dated by the traditional year for the fall of Troy, 1184 BCE
const events = {
  leaves: { name: 'Helen Leaves Sparta', date: 'c. 1195 BCE', tags: ['helen', 'sparta', 'causes'] },
  siege: { name: 'Siege Begins', date: '1194 BCE', tags: ['odysseus', 'achilles', 'troy', 'causes'] },
  duel: { name: 'Death of Hector', date: '1185 BCE', tags: ['achilles', 'hector', 'troy', 'shield', 'wrath'] },
  gift: { name: 'The Greeks’ Gift', date: '1184 BCE', tags: ['odysseus', 'troy', 'horse', 'fall'] },
  sack: { name: 'Sack of Troy', date: '1184 BCE', tags: ['odysseus', 'helen', 'troy', 'horse', 'fall'] },
  weaving: { name: 'Penelope’s Trick', date: 'c. 1177 BCE', tags: ['penelope', 'ithaca', 'shroud', 'journey'] },
  contest: { name: 'Contest of the Bow', date: '1174 BCE', tags: ['odysseus', 'penelope', 'ithaca', 'bow', 'journey'] },
}

const itemsIn = (property) => Object.keys(items).filter((id) => items[id].property === property)
const eventsWith = (id) => Object.keys(events).filter((e) => events[e].tags.includes(id))

const Row = ({ label, children }) => (
  <div className={`hrp-group${label === 'name' ? ' hrp-group-title' : ''}`}>
    <span className="props-field">{label}</span><div className="hrp-sep" />{children}
  </div>
)

const ItemLinks = ({ ids, onOpen }) => (
  <div className="props-links">
    {ids.map((id) => (
      <button key={id} type="button" className="hrp-link props-link" onClick={() => onOpen(id)}>
        <Icon name={items[id].property} />{items[id].name}
      </button>
    ))}
  </div>
)

function ItemDetails({ id, onOpen, onOpenEvent }) {
  const item = items[id]
  const itemEvents = eventsWith(id)
  return (
    <>
      <div className="hrp-view">
        <Row label="name"><p className="props-name"><Icon name={item.property} />{item.name}</p></Row>
        {Object.entries(item.fields).map(([label, value]) => (
          <Row key={label} label={label}>{items[value] ? <ItemLinks ids={[value]} onOpen={onOpen} /> : <p>{value}</p>}</Row>
        ))}
      </div>
      {itemEvents.length > 0 && (
        <div className="props-elements">
          <div className="props-head"><span>Elements</span><span>{itemEvents.length}</span></div>
          {itemEvents.map((e) => (
            <button key={e} type="button" className="props-row" onClick={() => onOpenEvent(e)}>
              <span className="props-dot" style={{ color: item.color }} />
              <span className="props-row-name">{events[e].name}</span>
              <span className="props-row-meta">{events[e].date}</span>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

function EventDetails({ id, onOpen }) {
  const event = events[id]
  return (
    <div className="hrp-view">
      <Row label="name"><p>{event.name}</p></Row>
      <Row label="date"><p>{event.date}</p></Row>
      {properties.map((property) => {
        const ids = event.tags.filter((tag) => items[tag].property === property.id)
        return ids.length > 0 && <Row key={property.id} label={property.name.toLowerCase()}><ItemLinks ids={ids} onOpen={onOpen} /></Row>
      })}
    </div>
  )
}

function PropertiesDemo() {
  const [propertyId, setPropertyId] = useState('characters')
  const [itemId, setItemId] = useState('odysseus')
  const [eventId, setEventId] = useState(null)
  const property = properties.find((p) => p.id === propertyId)

  const openItem = (id) => {
    setPropertyId(items[id].property)
    setItemId(id)
    setEventId(null)
  }

  return (
    <div className="live-demo">
      <div className="props-stage">
        <div className="props-panel">
          <div className="props-tabs">
            {properties.map((p) => (
              <button key={p.id} type="button" className={`props-tab${p.id === propertyId ? ' is-active' : ''}`} title={p.name}
                aria-label={p.name} aria-pressed={p.id === propertyId} onClick={() => openItem(itemsIn(p.id)[0])}>
                <Icon name={p.id} />
              </button>
            ))}
          </div>
          <div className="props-list">
            <div className="props-head"><span>{property.name} · {itemsIn(propertyId).length}</span><span aria-hidden="true">+ Add</span></div>
            {itemsIn(propertyId).map((id) => (
              <button key={id} type="button" className={`props-row${id === itemId && !eventId ? ' is-selected' : ''}`} onClick={() => openItem(id)}>
                <span style={{ display: 'flex', color: items[id].color }}><Icon name={propertyId} /></span>
                <span className="props-row-name">{items[id].name}</span>
                <span className="props-row-meta">{eventsWith(id).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="props-panel">
          <div className="hrp-header">
            <span className="hrp-type">{eventId ? 'Event' : property.name}</span>
            <div className="hrp-actions" aria-hidden="true">
              <span className="hrp-btn"><svg viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /><path d="m15 5 4 4" /></svg></span>
              <span className="hrp-btn"><svg viewBox="0 0 24 24"><path d="M15 3h6v6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /><path d="M9 21H3v-6" /></svg></span>
            </div>
          </div>
          <div className="props-body" key={eventId ?? itemId}>
            {eventId
              ? <EventDetails id={eventId} onOpen={openItem} />
              : <ItemDetails id={itemId} onOpen={openItem} onOpenEvent={setEventId} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertiesDemo
