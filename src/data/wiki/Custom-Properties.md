# Custom Properties

Custom properties group things like characters, locations, or books into their own tab in the left panel. Each property has its own icon and fields, and each item in it, such as one character, can be added to any number of events and spans.

Properties belong to the timeline they're made in. Eras can't have them.

## Creating a property

Click **+** at the end of the tabs in the left panel, then start from a preset or choose **Create custom**.

| Preset | Fields |
| --- | --- |
| Characters | Born, Died, Role |
| Locations | Coordinates, Region |
| Arcs | Dates, Theme |
| Factions | Founded, Leader |
| Artifacts | Created, Owner |
| Books | Author, Published |

A preset only fills in the form, so you can change its name, icon, and fields before clicking **Create**.

The property gets its own tab. Drag property tabs to reorder them, and right-click one to choose **Edit Property** or **Delete Property**. Deleting a property keeps its items as regular tags.

## Fields

Fields hold details about each item, such as when a character was born. Add them with **Add field** and pick a type:

- **Text**, **Number**, and **Link**
- **Date** - a year or date, written like any other date (see [[Dates]])
- **Start & end** - a range of dates; either end can be left empty
- **Coordinates** - a latitude and longitude

Under **From this timeline**, a field can point to **Events**, **Spans**, **Eras**, **Groups**, **Tags**, or the items in a property, including the same one. A book's author can link to a character, for example, and a character's teacher to another character.

If you change a field's type, values that don't fit the new type are hidden instead of deleted. Switch back to see them again. Removing a field deletes its values.

## Items

Open a property's tab and click **Add** to create an item, or click an existing one to open it in the right panel. There you can fill in its fields, set a color, and attach a note, a wiki article, or sources (see [[Notes]]). The panel also lists every event and span the item is on.

![Demo: browse characters, locations, artifacts, and story arcs](/wiki/demo/properties)

Each name can only be in one property. To turn a regular tag into an item, right-click it in the Tags tab and choose **Move to** followed by the property's name.

## Adding items to events and spans

Edit an event or span, click **+ Add property**, and pick the property under **Custom**. Type a name to choose an existing item or create a new one, or several at once separated by commas.

In overview mode, click an item to open it.

To show an item as a label on the timeline, open it, switch to edit mode, and turn on **Use as Label**.

## Filtering

Filter by an item the same way as a tag, such as `#raphael` or `#"leonardo da vinci"`. Shift-click an item in its tab to add it to the filter query. See [[Searching]].

## Locations on the map

If a property has a **Coordinates** field, turn on **Place events on the map** in **Edit Property** to let events and spans use their item's coordinates when they have none of their own. It's already on in the **Locations** preset.

To show the items themselves as markers too, turn on **Show Custom Properties** in the **Maps** settings. See [[Map-View]].

## Spreadsheets and the web viewer

In the [[Views|Spreadsheet view]], each property has its own column. Separate several items in a cell with commas.

When you import a `.csv` file, any column can become a property. See [[Files]].

Custom properties also show in the web viewer, where they can be opened but not edited.
