# Organization

Tags and groups help keep larger timelines manageable. For things with details of their own, such as characters or locations, see [[Custom-Properties]].

## Tags

Tags are labels that can be applied to events, spans, and eras. They can represent anything useful for your project: topics, categories, people, factions, locations, or any other dimension you want to track across elements. They appear in the sidebar's Tags tab and in the quick tag strip at the top of the Timeline tab.

For each tag you can:
- Set a color, shown as a dot on the element and in the tag strip
- **Spotlight** - highlight only elements with that tag on the canvas
- **Hide** - remove elements with that tag from the canvas entirely
- **Use as Label** - show the tag as a label on elements in the timeline canvas
- **Apply Color to Elements** - copy the tag's color onto every element that has the tag, from its right-click menu
- **Rename** - change the tag everywhere at once, from its right-click menu or the right panel. Using the name of an existing tag merges the two.

Click a tag in the Tags tab to open it in the right panel, where you can attach a note, a wiki article, or sources, and see every event and span that has it. Shift-click it to add it to the filter query instead.

Tags are created on the fly when added to an element. Type several at once separated by commas, such as `war, politics, rome`, to add them all.

## Groups

Groups are display layers that organize elements into separate visual lanes on the canvas. They can represent parallel storylines, characters, regions, thematic threads, or any set of elements you want to visually separate. Every event and span belongs to a group. Eras do not support groups.

From the Groups tab in the sidebar you can:
- Add groups and set their colors
- Reorder groups by dragging, or drag one onto another to put it inside
- Toggle a group's visibility to show or hide all its elements at once, including any groups inside it

Right-click a group in the Groups tab, or its outline or title on the timeline, for more:
- **Add Group Inside** - create a new group inside this one
- **Apply Color to Elements** - copy the group's color onto every element in the group
- **Show Outline** or **Hide Outline** - show or hide the colored box around the group. For groups that run the full timeline, this is **Show Band** or **Hide Band**.
- **Delete** - remove the group. Its elements move to the group it was inside, or to the first group in the timeline if it wasn't inside one.

Click a group in the Groups tab, or its outline or title on the timeline, to open it in the right panel. There you can rename it, change the settings below, attach a note, a wiki article, or sources, and see everything in it.

When creating or editing an element, you can assign it to any existing group or create a new one on the fly from the group dropdown.

## Group width

**Width**, in the right panel's edit mode, sets how much of the timeline a group covers:

- **Fit to events** - the group is only as wide as what's in it
- **Custom range** - the group covers the start and end dates you pick. If something in the group falls outside them, the group stretches to include it, and the right panel shows how many elements are outside the range.
- **Full timeline** - the group runs across the whole timeline as a band

Groups that don't overlap in time can sit side by side, so the timeline takes up less height.

## Nested groups

A group can go inside another, and that group inside another again. Choose its **Parent** in the right panel, or drag it onto the other group in the Groups tab. To take it back out, set **Parent** to **None**.

A nested group can't run the full timeline. Setting its width to **Full timeline** takes it out of its parent.

## Collapsing groups

Click the arrow next to a group's title on the timeline to shrink the group to a slim bar that shows its title and how many elements are in it. Click it again to open the group. **Collapse Group** and **Expand Group** in the right-click menu on the timeline do the same.

![Demo: collapse and expand groups](/wiki/demo/groups)

- Selecting something inside a collapsed group, such as from the sidebar, opens the group.
- Arrows between connected events point to the bar while their event is hidden. Lines between spans are hidden until you open the group.
- Collapsed groups are saved with the timeline. In the web viewer, opening or collapsing a group doesn't change the file.

A group needs its outline or band showing to be collapsed.
