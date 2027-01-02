# Elements

Timelines are built from three element types: events, spans, and eras. Each is created from the New menu in the sidebar or by right-clicking on the canvas. Elements can be organized further using [[Organization|tags and groups]].

Date fields accept years, calendar dates, and dynamic keywords that track the present. See [[Dates]] for the formats and how to write them.

Elements are edited in the right panel. Common properties are always shown; optional ones such as coordinates, thumbnail, icon, font size, connected events, connected timelines, line and border style, and visibility options appear once set, or when added with **+ Add property**. Events and spans can also have your own [[Custom-Properties|custom properties]], such as characters or locations. See [[Interface]].

## Colors

The color picker shows your **Favorites**, the current **Theme**'s colors, and colors already used **In this timeline**, so matching colors across elements is a click. Use the star in the picker to add or remove a favorite.

An event uses its parent span's color unless you give it its own; click the revert button in its color field to go back to the inherited color. To color many elements at once, use **Apply Color to Elements** on a tag or group (see [[Organization]]).

## Font size

Add **Font Size** to an event or span with **+ Add property** to give its label a custom size in pixels, from 6 to 32. Use the stepper buttons or type a number. Elements without one use the timeline's **Event Font Size** from the appearance settings. An event's card grows to fit larger text, while a span's text is capped by its size so it stays inside its lane.

## Connected events

Connected events draw an arrow from one event to another on the canvas, for cause and effect or anything that leads to something else. Add **Connected Events** to an event with **+ Add property**, then search for the event to connect and pick it. An event can connect to several others.

Each connection appears on both events. The arrow button beside it shows which way the arrow points, and clicking it reverses the arrow. Click the event's name to select it, or × to remove the connection. Only events can be connected this way, since spans are already linked by branches, extends, and merges.

To draw the arrows as curves, turn on **Curved Connection Lines** in the timeline's appearance settings. It also curves the lines that cross a gap between spans.

## Connected timelines

Connected timelines link an element to another timeline, or to a specific element in it. Add **Connected Timelines** with **+ Add property**, pick a timeline (or **This timeline**), then pick an element or leave it on **Whole timeline**. An element can have several.

In overview mode, click a connected timeline to jump to it. A **Back** button then takes you back to where you followed the link from. If a linked timeline is no longer in your library, the connection is marked as missing. In the web viewer, connections to other timelines are hidden.

## Converting

Right-click an event and choose **Convert to Span** to turn it into a span that starts at its date and runs for one year, month, or day, matching the date's precision, ready for you to set the real end. Right-click a span and choose **Convert to Event** to turn it into an event at its start date; its end date and span relationships are dropped. Both work from the canvas and the sidebar.

## Events

An event marks a single point in time. It appears as a labeled marker on the canvas at its date.

![Demo: two events with dates and tags](/wiki/demo/events)

**Properties:**
- **Name** - the event label
- **Date** - a single year or calendar date
- **Approximate** - prefixes the displayed date with a circa marker, see [[Dates]]
- **Tags** - for filtering and color-coding
- **Group** - which display group the event belongs to
- **Custom properties** - items such as characters or locations, see [[Custom-Properties]]
- **Parent span** - optionally associate the event with a span that contains it
- **Line style** - solid, dashed, dotted, or none
- **Border style** - solid, dashed, dotted, or none
- **Font size** - a custom label size in pixels
- **Connected events** - arrows to other events
- **Connected timelines** - links to other timelines or elements
- **Map coordinates** - latitude and longitude, if [[Map-View|map view]] is enabled
- **Notes** - an attached Markdown file
- **Wiki** - a linked MediaWiki URL, displayed inline in the right panel (requires wiki integration to be enabled in timeline settings)

**Example:**
```json
{
  "id": "event-thera-eruption",
  "type": "event",
  "title": "Thera Volcanic Eruption",
  "date": -1627,
  "approximate": true,
  "parents": ["span-minoan-civilization"],
  "tags": ["volcano"],
  "eventLineStyle": "dotted",
  "eventBorderStyle": "dotted",
  "fontSize": 14,
  "connections": ["event-late-minoan-decline"],
  "groupId": "g-main",
  "noteFile": "thera-eruption.md"
}
```

## Spans

A span represents a named period with a start and end. Spans are the most flexible element type and are suited for dynasties, storylines, character arcs, conflicts, or any continuous thread of time.

Spans support three types of relationships with other spans:

- **Branch** (`parent`) - the span starts within another span's range and is rendered offset above or below it, showing a diverging thread. Multiple branches from the same parent alternate above and below.
- **Extend** (`extendFrom`) - the span continues another span on the same lane. It can start exactly where the other ends, for a seamless continuation, or any time after, leaving a gap between them.
- **Merge** (`mergeParents`) - a visual-only connection showing that this span converges into one or more spans at its end point. A span merging into several spans is moved between them so its connectors don't overlap; otherwise no lane change occurs. Files saved before 0.9.0-alpha.2 store a single target in `mergeParent`, which still works.

![Demo: spans that branch, extend, and merge](/wiki/demo/spans)

A span can branch or extend from more than one span. Add each one in the **Parent** field in the right panel. The first decides where the span sits, and the others only add connecting lines. If a parent ended before the span starts, a line crosses the gap between them. Only spans that start at or before this one can be its parents.

All three relationships, along with an event's parent span, are what the `family:` filter follows. It isolates a span together with everything descending from it, and Shift-clicking a span on the canvas does the same thing. See [[Searching]].

**Properties:**
- **Name** - the span label
- **Start / End** - year or calendar date
- **Approximate start / end** - prefixes either end of the displayed range with a circa marker, see [[Dates]]
- **Color** - the span's display color
- **Size** - thin, normal, or thick
- **Tags** - for filtering and color-coding
- **Group** - which display group the span belongs to
- **Custom properties** - items such as characters or locations, see [[Custom-Properties]]
- **Branch from** - the span to branch off (`parent`)
- **Extend from** - the span to continue from (`extendFrom`)
- **Extra parents** - IDs of any parents after the first (`extraParents`)
- **Merge into** - IDs of the spans to converge with at the end
- **Visibility** - option to hide the name, date, or both from the canvas
- **Font size** - a custom label size in pixels, capped by the span's size
- **Connected timelines** - links to other timelines or elements
- **Map coordinates** - latitude and longitude, if [[Map-View|map view]] is enabled
- **Notes** - an attached Markdown file
- **Wiki** - a linked MediaWiki URL, displayed inline in the right panel (requires wiki integration to be enabled in timeline settings)

**Example:**
```json
{
  "id": "span-minoan-civilization",
  "type": "span",
  "title": "Minoan Civilization",
  "start": -3000,
  "end": -1450,
  "approxStart": true,
  "approxEnd": true,
  "color": "#B8860B",
  "tags": ["culture", "politics"],
  "groupId": "g-main",
  "noteFile": "minoan-greece.md"
}
```

### Labels on short spans

When a span is too short for its name, the name is cut off. Turn on **Labels Beside Short Spans** in the timeline's appearance settings to show it just past the span's end instead.

## Eras

An era is a large-scale categorization that provides context across a broad period of time. Unlike spans, eras don't belong to a group.

When eras overlap in time, they are stacked automatically. Shorter eras are placed above longer ones that contain them, touching edge to edge. This happens without any manual configuration, so nesting eras of different scales (e.g. a century inside a millennium) will stack them correctly on the canvas.

![Demo: three shorter eras stacked above the longer one that contains them](/wiki/demo/eras)

**Properties:**
- **Name** - the era label
- **Start / End** - year or calendar date
- **Approximate start / end** - prefixes either end of the displayed range with a circa marker, see [[Dates]]
- **Fuzzy start / end** - fades out that edge of the band instead of drawing a hard boundary, for an era whose bounds are uncertain
- **Color** - the era's display color
- **Size** - normal, thick, or extra thick
- **Tags** - for filtering and color-coding
- **Visibility** - option to hide the name, date, or both from the canvas
- **Connected timelines** - links to other timelines or elements
- **Map coordinates** - latitude and longitude, if [[Map-View|map view]] is enabled
- **Notes** - an attached Markdown file
- **Wiki** - a linked MediaWiki URL, displayed inline in the right panel (requires wiki integration to be enabled in timeline settings)

**Example:**
```json
{
  "id": "era-bronze-age",
  "type": "era",
  "title": "Bronze Age",
  "start": -3000,
  "end": -1100,
  "color": "#e6d1b7",
  "noteFile": "bronze-age.md"
}
```
