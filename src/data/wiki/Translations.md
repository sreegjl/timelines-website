# Translations

Timelines is translated by its community. You can improve an existing language or start a new one, and try your work in the installed app as you go.

Each language is a folder of `.json` files named after its language code, such as `fr` or `pt-BR`. To change the language the app uses, see [Interface](/wiki/Interface#language).

## Translation updates

Translation fixes don't wait for a new release. The app downloads them once a day at startup, and **Check for Updates** next to **Translations** in app settings under **General** fetches them right away.

## Improving a language

Copy the language's folder from [GitHub](https://github.com/sreegjl/timelines/tree/main/src/locales). Values left empty (`""`) haven't been translated yet, and the `en` folder has the English for each one.

Change only the values, not the key names. Keep placeholders like `{{count}}` and tags like `<1>` and `</1>` as they're written, but move them wherever your sentence needs them.

## Starting a new language

Generate a blank template to work from. In a [copy of the source code](/wiki/Installation#building-from-source) with dependencies installed, add an empty folder for your language in `src/locales/`, such as `src/locales/de`, and run:

```bash
npm run i18n:extract
```

This fills the folder with every piece of text in the app, ready to translate.

## Trying it in the app

1. In app settings under **General**, click the folder icon next to **Translations**.
2. Put your language folder inside, so the files are at paths like `fr/app.json`.
3. Click **Check for Updates** in the same row to load your files, then set the app to that language. New languages are added to the language list.

Click **Check for Updates** again whenever you edit the files.

Your files take priority over the translations that come with the app. Anything left empty keeps its current translation, or shows in English if it doesn't have one, so you don't need to finish everything at once.

## Sharing your translation

To get your translation into the app for everyone, open a pull request on GitHub. The [translation guide](https://github.com/sreegjl/timelines/blob/main/CONTRIBUTING-i18n.md) covers the details. Once it's released, delete your copy from the translations folder so it doesn't override later fixes.
