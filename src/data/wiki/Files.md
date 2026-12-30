# Files

Everything you make in Timelines lives in plain files on your computer. This page covers where those files are, how saving works, and what happens when you rename, duplicate, or delete a timeline.

## Where everything is stored

- **Timelines** are single `.timeline` files (JSON) in your timelines folder.
- **Notes** live in a `.notes` folder and **images** in a `.assets` folder, organized per timeline.

The first time you open Timelines, it asks where to keep your timelines: **Use Default** keeps them in the app's data folder, or **Choose...** picks a folder of your own, such as one in Documents or one you already back up.

All three locations can be changed later in app settings under **Files**, and each has an **Open Folder** button so you can get to your files directly. Folders you create in the library are real folders on disk inside your timelines folder.

Notes and images are keyed to an internal id that never changes, so renaming a timeline does not move or break its notes and images.

## Changing the timelines folder

When you pick a new timelines folder in app settings, Timelines offers to move your existing timelines, with their notes and images, into it:

- **Move Timelines** - moves everything to the new folder. If a file with the same name already exists there, it's left in the old folder and listed when the move finishes. Nothing in the new folder is overwritten.
- **Switch Without Moving** - uses the new folder as it is. Your timelines stay in the old folder and won't appear in the library until you switch back.

Moving isn't offered when one folder is inside the other. If the new folder looks like it's synced by another service, such as Dropbox or iCloud, and you use [[Git-Sync|Git Sync]], the app warns you, since using both can create conflicting or duplicate timelines.

## Saving

Timelines has no save button. Every change you make, such as adding an event, editing a field, or adjusting project settings, is written to disk automatically within moments.

Saves are written atomically: the file is fully written to a temporary location first, then swapped into place. If the app crashes or your computer loses power mid-save, the previous version of the file stays intact.

Notes auto-save a couple of seconds after you stop typing, when you click away, and when you close the app. See [[Notes]].

## Renaming

A timeline's name is also its filename. When you edit the name in project settings, the file is renamed once you finish, meaning when you press Enter, click away from the name field, or close settings.

Two timelines cannot share the same filename. If you try to rename or create a timeline with a name that is already taken, the app shows a message and keeps everything as it was. Nothing is overwritten.

## Duplicating

Duplicating a timeline creates a full copy named "Copy", with "Copy 2", "Copy 3", and so on used if those names are taken. The copy includes the timeline itself plus its notes and images, stored separately from the original, so editing one never affects the other.

## Deleting

When deleting a timeline, you choose whether its notes and images are deleted with it or left on disk. Deleting cannot be undone, so leaving notes and images behind is the safer default.

## Importing a spreadsheet

You can turn a spreadsheet into a timeline. Export it as a `.csv` file, then drop it on the home screen or use **Import**. In the import window:

- **Columns** - choose what each column becomes: title, date, end date, description, group, tags, color, or a custom property. A title and a date are required; anything else can be set to **Don't import**.
- **Date Order** - how to read dates like `03/04/2024`, as month/day/year or day/month/year. Plain years and `YYYY-MM-DD` dates are always understood.
- **Preview** - shows how many events and spans will be created, and lists any rows that will be skipped because they have no title or no readable date.

Rows with an end date after their start date become spans; the rest become events. Group names in the file create matching groups, and the timeline's start and end are set around your data. Any number of columns can be set to **Custom property**. Each becomes a [[Custom-Properties|custom property]] named after its header, and a cell can hold several items separated by commas.

## Working with files directly

Because timelines are plain files, you can back them up, sync them, or move them between computers like any other document. A `.timeline` file dropped into your timelines folder appears in the library automatically, and exported packages can be shared and imported on another machine; see [[Exporting]].

Avoid editing a `.timeline` file by hand while the app has it open, since the app's automatic saves can overwrite your manual changes.
