# Dates

Every date in Timelines is one of three things: a year, a calendar date, or a dynamic keyword that resolves to the present. This page covers how to write them, how they are displayed, and the settings that control the timeline's own span of time. Most date settings are in the **Dates** section of the timeline's settings.

![Demo: the same dates with different era labels](/wiki/demo/dates)

## Writing dates

Date fields (an event's **Date**, a span or era's **Start** and **End**) accept whatever precision you need:

- **Year** - `2026`, or a negative number such as `-1627` for a year before year 0
- **Month** - `07/2026`, or `2026-07` if your format is set to `YYYY-MM-DD`
- **Day** - a full calendar date, written in whichever format is active

Precision is remembered, so an element dated to a year is not silently treated as January 1st of that year.

Month and day dates need **Calendar View** turned on in the **Views** part of the timeline's advanced settings. It also adds the Calendar view, see [[Views]].

## Time of day

A full calendar date can also carry a time of day. While editing a day-precision date, click the clock icon in the date field and pick a time from the list or type one, such as `3:30 PM` or `15:30`. The time appears next to the date, and clicking it reopens the picker, where **Clear time** removes it.

**Time Format**, in the timeline's date settings, controls how times are shown and typed: `1:30 PM` or `13:30`. It defaults to 24-hour when the date format is `YYYY-MM-DD` and 12-hour otherwise.

## Era labels

A negative year always means a year before year 0, but what gets written on the canvas is up to you. The **Negative Era** and **Positive Era** fields in the timeline's date settings add a label after the number:

- Leave **Negative Era** empty and `-1627` displays as `-1627`
- Set it to `BCE` and the same year displays as `1627 BCE`
- Set it to `MYA` on a geological timeline and `-3.5` displays as `3.5 MYA`

**Positive Era** does the same for years after 0, such as `CE` or `AD`. Both are free text up to 10 characters, and both are labels only. When a negative year carries a label, the minus sign is dropped and the number is shown as a positive value. What gets stored in the file is always the plain signed number, so filters and sorting are unaffected by whatever the labels say.

To put a label in front of the year instead, as in `AD 500` or `BCE 500`, turn on **Negative Era Before Year** or **Positive Era Before Year** in the same settings.

## No year zero

By default, years are counted like a number line, so year 0 sits between -1 and 1. Historians count differently: 1 BCE is followed directly by 1 CE, with no year 0 in between. Turn on **No Year Zero** in the date settings to count years that way, so durations across the boundary come out right. For example, a span from 1 BCE to 1 CE lasts one year instead of two.

Existing dates keep their labels when you turn it on, and anything at year 0 moves to 1 BCE.

## Approximate dates

Use an approximate date when a date is an estimate rather than a record. **Approximate Date** in the timeline's date settings controls the marker, such as `c.`, `ca.`, or `circa`; leaving it empty uses `c.`.

In the right panel's edit mode, hover a date field and click the **≈** button beside it to mark that date approximate. Spans and eras have one on both the start and end dates, so a range can display as `c. 1451 - 1506` or `c. 625 - c. 545 BC`. These markers affect only how dates are displayed, not their position, sorting, or filtering.

Era bands do not show dates on the canvas. Add **Fuzzy Start** or **Fuzzy End** to an era with **+ Add property** when you also want an uncertain edge to appear visually.

## Date formats

The **Date Format** setting, in a timeline's date settings, controls how month and day dates are shown and typed:

- `MM/DD/YYYY` (default)
- `DD/MM/YYYY`
- `YYYY-MM-DD`

This is a display and input preference, saved per timeline. Dates are always stored inside the `.timeline` file in ISO form (`YYYY-MM-DD`), so a timeline typed in one format still reads correctly for someone using another.

Dash-style ISO input is recognized whichever format is active, so `2026-07-04` always works. Slash input follows the selected order, meaning `07/04/2026` is July 4th on `MM/DD/YYYY` and April 7th on `DD/MM/YYYY`.

## Durations

**Show Durations** in the timeline's appearance settings displays the length of every span and era. Calendar timelines use years, months, and days, such as `3 yrs, 8 mos, 5 days`; year-only timelines show years, such as `1,450 yrs`. Durations update automatically when an element's dates change.

For timelines whose units are not years, set **Duration Unit** in the date settings. A geological timeline can use `Ma`, for example, so a range from `-3.5` to `-1.2` displays as `2.3 Ma`. Leaving it empty uses `yr` or `yrs`. It isn't used while **Calendar View** is on, since durations are then shown in years, months, and days.

On the canvas, a span's duration follows its date range and an era's follows its name. Spans and eras also gain a **Duration** row in the right panel. Hiding a span's date with **Hide Date** or **Hide Details** hides its duration too.

## Time since

**Show Time Since** in the timeline's appearance settings shows how long ago each event happened, counted from today, next to its date: for example `150 yrs ago`, or `in 2 yrs` for an event in the future. An event dated today shows **Today**. It uses the same units as durations, and events also gain a **Time Since** row in the right panel.

## Pasting dates

You can paste dates written out in words, the way Wikipedia writes them, into any date field: `3 August 1992`, `August 3, 1992`, or `August 1992`. Month names work in English and in the app's other interface languages, so `3 augustus 1992` works too. A year with an era marker, such as `44 BC` or `AD 1066`, is read as that year, following the **No Year Zero** setting. The pasted date is rewritten in the timeline's own format straight away. Anything that could mean more than one date is left as you pasted it rather than guessed.

## Dynamic dates

A date field can hold a keyword instead of a fixed date. Keywords re-resolve to the present every time the timeline loads, so a span that runs to the present day keeps up on its own.

| Keyword | Resolves to |
| --- | --- |
| `current`, `today`, `now` | today's date |
| `current-month` | the current month |
| `current-year` | the current year |

The keyword itself is what gets saved, not the date it resolved to. When you are not editing the field, it displays as the keyword's name with the resolved date beside it, such as "Today (07/25/2026)".

## The timeline's range

A timeline covers the period you give it, from a few days to billions of years. In the timeline's general settings:

- **Start Point** - the first year or date shown
- **End Point** - the last year or date shown
- **Timeline Length** - how much horizontal room that period gets, from `0.2x` to `5x`. Higher values spread elements out and reduce overlap on a crowded timeline. You can also adjust it directly on the canvas with Alt + scroll (Option + scroll on Mac), or with Ctrl + scroll and pinch when **Zoom Stretches Time** is on in app settings. See [[Interface]].

Start and End accept the same formats as any other date field.

## Today marker

**Today Marker**, in the timeline's appearance settings, draws a vertical line at the current date. Like a dynamic date, it moves on its own as time passes. It is off by default, and only useful on timelines whose range includes the present.

---

*Looking for date filters in search queries? See [[Searching]].*
