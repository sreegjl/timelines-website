# Interface

Once you've created or opened a timeline, you'll see the main editor. The canvas is in the middle, with the sidebar on the left, the right panel on the right, and the top bar above them.

![Demo: the editor, with the top bar, the sidebar on the left, the canvas in the middle, and the right panel](/wiki/demo/editor)

## Top Bar

The top bar shows the timeline's name on the left.

**View switcher** - Moves between the Timeline, [[Map-View|Map]], Spreadsheet, and Calendar views. It appears once a timeline has more than one view turned on. Alt+1 to Alt+4 switch views from the keyboard. To make the switcher bigger, turn on **Large View Switcher** in app settings under **General**. See [[Views]].

**Panel buttons** - Show or hide the sidebar and the right panel.

**Lock** - Keeps the right panel the way it is. Lock it while it's open and it stays open when nothing is selected, still showing the last thing you selected. Lock it while it's closed and it stays closed when you select something. Click the lock again to go back to normal.

**Back** - Appears after you follow a link to another timeline or element, and returns you to where you were.

The Spreadsheet view has no side panels, so the panel buttons and lock are hidden there.

## Sidebar

The left sidebar has three tabs, plus one for each custom property you add:

**Timeline tab** - Browse all elements organized by era or span. Use the search box to filter by title, or use the tag strip at the top to spotlight elements by tag. The New menu lets you create a new event, span, or era. Right-click any element to edit, duplicate, or delete it.

**Tags tab** - Lists all tags in the timeline with element counts. For each tag you can set a color, hide all elements with that tag from the canvas, spotlight elements with that tag, or use it as a label. Click a tag to open it in the right panel, or right-click it to rename or delete it.

**Groups tab** - Lists all display groups. Groups can be reordered or put inside each other by dragging, given a color, and toggled visible or hidden. Click a group to open it in the right panel, or right-click it for more options. See [[Organization]].

**Custom property tabs** - Each [[Custom-Properties|custom property]], such as Characters or Locations, has a tab listing its items. Click **+** at the end of the tabs to add one.

The timeline menu (chevron next to the timeline title) gives access to settings, export options, and switching between timelines.

## Timeline Canvas

The main canvas is where you view and edit your timeline. Right-click an empty area to add an element at that point in time. Click an existing element to select it. Scroll to pan, Shift + scroll to pan vertically, and Ctrl + scroll to zoom. Alt + scroll (Option + scroll on Mac) stretches or compresses the timeline horizontally without resizing elements, the same as changing **Timeline Length** in timeline settings (see [[Dates]]).

Zooming makes text smaller as you zoom out. To stretch time instead, turn on **Zoom Stretches Time** in app settings under **Hotkeys**. Ctrl + scroll (Cmd + scroll on Mac) and trackpad pinch then stretch the timeline, and Alt + scroll zooms.

Right-click an event or span to convert it into the other type.

Click a group's outline or title to select it, or the arrow next to its title to collapse it. See [[Organization]].

The button bar in the top-right corner contains zoom in/out buttons, a filter menu, and a settings shortcut.

At the bottom of the canvas is a scrollbar that lets you jump to any point in the timeline. It also has a play button that animates through the timeline from start to end.

The playback options menu next to the play button sets the **Speed** (from 0.25× to 8×), the **Direction** (forward or reverse), and **Loop**. These also have shortcuts: `,` and `.` for slower and faster, `R` to reverse, and `L` to loop.

## Right Panel

The right panel shows the properties of the selected element, group, tag, or custom property item. It has two modes toggled with the pencil icon:

**Overview mode** - Displays the element's name, date or date range, tags, custom properties, group, parent spans, and note content. If a MediaWiki article is linked, it renders inline. Clicking a tag or custom property item opens it; clicking a linked span navigates to it.

**Edit mode** - Edit the element's name, date, parent, tags, group, and color. Optional properties such as coordinates, thumbnail, icon, font size, connected events, connected timelines, line and border style, and hide date stay out of the way until they have a value. Add one, or a [[Custom-Properties|custom property]], with **+ Add property**, and remove it again with the × that appears when you hover it. Press Enter in a text field to move to the next one.

Below the properties, the **Note**, **Wiki**, and **Sources** buttons attach a note, a wiki article, or sources. See [[Notes]].

If the element has [connected timelines](/wiki/Elements#connected-timelines), they appear in overview mode. Clicking one opens the linked timeline or element, and a **Back** button returns you to where you were.

While editing an event, drop an image anywhere on the panel to set it as the thumbnail.

The bottom bar has Previous / Next buttons to step through elements, and a Delete button to remove the selected element.

## Language

The interface language can be changed in app settings under **General**. Timelines is available in English, Brazilian Portuguese, Dutch, and French. Date and time formats are set per timeline and aren't affected by the language.

To fix a translation or add a language, see [[Translations]].
