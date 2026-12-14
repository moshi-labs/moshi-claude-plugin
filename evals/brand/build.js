// Inline the overview kit. Claude artifacts must render without a web server.
const fs = require('node:fs')
const path = require('node:path')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8').trim()

module.exports = function brand(page) {
  // The kit headers describe the source repos and do not belong in an artifact.
  const css = read('app.css').replace(/^\/\* Moshi brand kit[\s\S]*?\*\/\s*/, '')
  const field = read('app-field.js').replace(/^(?:\/\/[^\n]*\n)+/, '')
  const wordmark = '<span class="wordmark" role="img" aria-label="Moshi">' + read('moshi-wordmark.svg') + '</span>'
  return page
    .replace('%%STYLE%%', () => css + '\n' + read('report.css'))
    .replace('%%WORDMARK%%', () => wordmark)
    .replace('%%WORDMARK_JS%%', () => JSON.stringify(wordmark))
    .replace('%%FIELD%%', () => '<script type="text/javascript">\n' + field + '\n</script>')
}
