// Inline the overview kit. Claude artifacts must render without a web server.
const fs = require('node:fs')
const path = require('node:path')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8').trim()

// app.css is synced from the brand kit. The ground layer and its theme values only serve app-field.js, which the plugin does not
// ship, so they come out here. A sync that moves them must fail the build.
function appCss() {
  const css = read('app.css')
  const ground = /\/\* Ground:[\s\S]*?(?=\/\* Focus:)/, field = /\s*--(?:field-ink|field-strength|grain-blend|grain-opacity):[^;}]*;/g
  if (!ground.test(css) || !field.test(css)) throw new Error('app.css changed: update the ground cut in brand/build.js')
  return css.replace(ground, '').replace(field, '')
}

// The logo's path numbers are joined with commas, so it adds few words to the text the Claude directory scans. It draws the same.
// The cut into lines keeps each line and word under 1,000 characters: it falls before a tag or a path command.
function wordmarkLines() {
  const svg = read('moshi-wordmark.svg').replace(/(?<=[\d.])\s+(?=[-+.\d])/g, ',')
  const mark = '<span class="wordmark" role="img" aria-label="Moshi">' + svg + '</span>'
  const lines = mark.match(/[\s\S]{1,900}(?=[A-Z<]|$)/g)
  if (lines.join('') !== mark) throw new Error('moshi-wordmark.svg changed: update the line cut in brand/build.js')
  return lines
}

// Comments stay in the sources. Shipped CSS drops /* */ comments, and the page drops lines that hold only a // comment.
module.exports = function brand(page) {
  const css = [appCss(), read('wash.css'), read('report.css')].join('\n').replace(/\/\*[\s\S]*?\*\/\s*/g, '')
  const wordmark = wordmarkLines()
  return page
    .replace(/^[ \t]*\/\/.*\n/gm, '')
    .replace('%%STYLE%%', () => css)
    .replace('%%WORDMARK%%', () => wordmark.join('\n'))
    .replace('%%WORDMARK_JS%%', () => wordmark.map(line => JSON.stringify(line)).join('\n+ '))
}
