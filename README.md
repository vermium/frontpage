# frontpage

The public site and the membership API.

## web

```bash
cd web
pnpm install
pnpm dev
```

The dev server listens on port 3000. `pnpm build` writes the static site to `web/.output/public`.

### Writing

Blog posts are Markdown files in `web/content/sv/blog` and `web/content/en/blog`. Use the same file name and `slug` in both languages. Add a `timeline` text to the front matter to show the post on the timeline as well.

Help articles are in `web/content/*/help`, and the statutes are in `web/content/sv/statutes.md`. All other text is in `web/i18n/locales`.

### Languages

The languages are listed at the top of `web/nuxt.config.ts`. To add one:

1. Add a line to the list. `code` is used in addresses (`/de/blog`) and `language` is the full tag for dates and search engines (`de-DE`).
2. Add the file to `web/i18n/locales`. Texts that are missing are shown in English.
3. Add posts and help articles in `web/content/de` with `locale: de`. Use the same `slug` as in the other languages.
4. Add the membership email in `api/locales`, named after the `code`, for example `api/locales/de.json`. It needs a `subject` and a `text`, and the text must contain `{name}`. A language without this file is sent in English.

A post or help article that is not translated is shown in English, or in another language if there is no English version, with a note about it. The statutes are only in Swedish.

### Images

Covers are generated, so there is nothing to draw. Set `cover` in the post to a [Phosphor](https://phosphoricons.com) icon, a short text or your own picture in `web/public`:

```yaml
cover: i-ph-cpu-fill
cover: /24
cover: /my-picture.svg
```

A post without `cover` gets the logo. The same picture is used on the site and in the share image, which [Takumi](https://takumi.kane.tw) renders with the title and description. Change the share image in `web/app/components/OgImage/Cover.takumi.vue`, the shape in `web/app/components/CoverArt.vue` and the background in `web/app/utils/cover.ts`. The share images need `NUXT_APP_SECRET` in production, with at least 32 characters.

### Styling

The site uses [Nuxt UI](https://ui.nuxt.com) components. Change shared defaults, such as button sizes, form fields and article text, in `web/app/app.config.ts` instead of on each component. Colours and text sizes (`type-page`, `type-body` and so on) are in `web/app/assets/css/main.css`. Icons come from [Phosphor](https://phosphoricons.com). Write the full name, such as `i-ph-cpu-fill`, and the build finds it.

## api

```bash
cd api
cp .env.example .env
pnpm install
pnpm build
pnpm start
```
