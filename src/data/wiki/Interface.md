# Interface

Once you've created or opened a timeline, you'll see the main editor. It's divided into three panels around a central canvas. The left and right panels can be collapsed using the icons in the top bar.

## Sidebar

The left sidebar has three tabs:

**Timeline tab** - Browse all elements organized by era or span. Use the search box to filter by title, or use the tag strip at the top to spotlight elements by tag. The New menu lets you create a new event, span, or era. Right-click any element to edit, duplicate, or delete it.

**Tags tab** - Lists all tags in the timeline with element counts. For each tag you can set a color, hide all elements with that tag from the canvas, spotlight elements with that tag, or pin it for quick access.

**Groups tab** - Lists all display groups. Groups can be reordered by dragging, toggled visible or hidden, and given a color band. You can rename or delete groups from the kebab menu on each group card.

The timeline menu (chevron next to the timeline title) gives access to settings, export options, and switching between timelines.

## Timeline Canvas

The main canvas is where you view and edit your timeline. Right-click an empty area to add an element at that point in time. Click an existing element to select it. Scroll to pan, Shift + scroll to pan vertically, and Ctrl + scroll to zoom. Alt + scroll (Option + scroll on Mac) stretches or compresses the timeline horizontally without resizing elements, the same as changing **Timeline Length** in timeline settings (see [[Dates]]).

Zooming makes text smaller as you zoom out. To stretch time instead, turn on **Zoom Stretches Time** in app settings under **Hotkeys**. Ctrl + scroll (Cmd + scroll on Mac) and trackpad pinch then stretch the timeline, and Alt + scroll zooms.

Right-click an event or span to convert it into the other type.

The button bar in the top-right corner contains zoom in/out buttons, a filter menu, and a settings shortcut.

When a timeline has more than one view turned on, the view switcher in the top bar moves between the Timeline, [[Map-View|Map]], Spreadsheet, and Calendar views. Alt+1 to Alt+4 switch views from the keyboard. See [[Views]].

At the bottom of the canvas is a scrollbar that lets you jump to any point in the timeline. It also has a play button that animates through the timeline from start to end.

The playback options menu next to the play button sets the **Speed** (from 0.25× to 8×), the **Direction** (forward or reverse), and **Loop**. These also have shortcuts: `,` and `.` for slower and faster, `R` to reverse, and `L` to loop.

## Right Panel

The right panel shows the properties of the selected element. It has two modes toggled with the pencil icon:

**Overview mode** - Displays the element's name, date or date range, tags, group, parent spans, and note content. If a MediaWiki article is linked, it renders inline. Clicking a tag spotlights it; clicking a linked span navigates to it.

**Edit mode** - Edit the element's name, date, parent, tags, group, and color. Optional properties such as coordinates, thumbnail, icon, font size, connected events, connected timelines, line and border style, and hide date stay out of the way until they have a value. Add one with **+ Add property**, and remove it again with the × that appears when you hover it. Press Enter in a text field to move to the next one.

Below the properties, the **Note**, **Wiki**, and **Sources** buttons attach a note, a wiki article, or sources to the element. See [[Notes]].

If the element has [connected timelines](/wiki/Elements#connected-timelines), they appear in overview mode. Clicking one opens the linked timeline or element, and a **Back** button returns you to where you were.

While editing an event, drop an image anywhere on the panel to set it as the thumbnail.

The bottom bar has Previous / Next buttons to step through elements, and a Delete button to remove the selected element.

## Language

The interface language can be changed in app settings under **General**. Timelines is available in English, Brazilian Portuguese, Dutch, and French. Date and time formats are set per timeline and aren't affected by the language.

Translation fixes don't wait for a new release. The app downloads them once a day at startup, and **Check for Updates** next to **Translations** in the same settings section fetches them right away. To help translate Timelines, see the [translation guide](https://github.com/sreegjl/timelines/blob/main/CONTRIBUTING-i18n.md).
