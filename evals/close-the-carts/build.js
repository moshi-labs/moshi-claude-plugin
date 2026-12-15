const fs = require('node:fs')
const path = require('node:path')
const brand = require('../brand/build')

const page = brand(fs.readFileSync(path.join(__dirname, 'drafts.html'), 'utf8'))
const file = path.join(__dirname, '../../plugins/moshi/skills/close-the-carts/assets/drafts.template.md')
const instructions = `# Cart recovery review

Copy the fenced HTML into a private artifact. Repeat the list item once per draft in review order.
List failed drafts separately by lead in chat. Do not give failed drafts a send number.
Replace the double braces with HTML-escaped text. Preserve every message verbatim, including line breaks.
Use the organization name when available. The summary gives the draft count and review status.
Keep all IDs, links to customer profiles and send actions out of the page. Ask for decisions in chat.`

fs.mkdirSync(path.dirname(file), { recursive: true })
fs.writeFileSync(file, instructions + '\n\n````html\n' + page + '````\n')
