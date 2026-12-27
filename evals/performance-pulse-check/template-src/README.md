# pulse-check template source

`tpl.html` is the readable template. `build.js` inlines the overview brand kit, drops
the quotes around plain attribute values in the markup the code writes
(`class=sub`), optionally minifies CSS and JS, and writes the shipped
file. An output path ending in `.md` is wrapped in the Markdown template the plugin ships (the directory takes no `.html` from unverified publishers):

```
node build.js ../../../plugins/moshi/skills/performance-pulse-check/assets/pulse-check.template.md 1
```

The shipped file carries no data: its last script is `const DATA = null;`, which
the skill replaces with its own DATA block (SKILL.md step 9). Opened as is, it
shows a data-check banner that says the skill fills it.

- `node build.js <out> 1` writes the unminified template.
- `node build.js <out> 1 --sample` writes a preview with the sample DATA.
- `node build.js <out> "" <data.js>` renders a fixture's DATA block instead.
  For a gold, wrap it first:
  `{ printf 'const DATA = '; cat ../fixtures/day17-new-adset/expected-data.json; printf ';'; } > "$TMPDIR/day17.data.js"`.
- The sample DATA lives in `sample.js`; its daily rows are in `rows.txt`
  (`gen.js` generated them).
- `node check.js <data.js>` prints the data-check banner, the rendered text and
  the rendered HTML for one DATA file.
- `node negative/run.js` renders every `negative/*.data.js`, and every
  fixture's gold (`../fixtures/*/expected-data.json`), through the shipped
  template. It fails when an expected banner line, rendered string or HTML string
  is missing, when a gold shows a banner, or when the shipped file is over the
  size line. day17-new-adset's gold also has to show the sections 0.12.0 and
  0.13.0 added (all but Same ads, which needs a Moshi ad cloned from yours).

The shipped file must stay at or under 122,880 bytes. The negative suite checks this limit.

## Branding

The pulse check and cart drafts share the Moshi overview kit in `evals/brand/`.
The header uses the SVG wordmark. Historical avatar sources remain for older reports.
Refresh the kit from the `moshi-brand` skill with `node sync-claude.mjs /path/to/moshi-claude-plugin`.
Rebuild both templates with the command above and `node ../../close-the-carts/build.js`.

The shipped template is now built unminified (`node build.js <out> 1`), so the
scan can read every line of its code.

The directory also refuses a plugin with too much text to scan. So the build
drops `/* */` comments from CSS and whole-line `//` comments from the page, and
keeps them in the sources. Write a comment on its own line: the build keeps a
trailing one. `brand/wash.css` draws the ground as a still colour wash in place
of `brand/app-field.js`.
