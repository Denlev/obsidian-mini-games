// Inserts the pinball game into a copy of main.js / styles.css with small exact edits.
// Usage: node insert.js <main.js> <styles.css>
// It refuses to run twice and fails if an anchor is missing or not unique.
'use strict';
const fs = require('fs');
const path = require('path');

const [mainPath, cssPath] = process.argv.slice(2);
const dir = __dirname;
let main = fs.readFileSync(mainPath, 'utf8');
let css = fs.readFileSync(cssPath, 'utf8');
if (main.includes('class PinballGame') || css.includes('.mg9-box')) throw new Error('pinball is already inserted');

const once = (s, anchor) => {
  const i = s.indexOf(anchor);
  if (i < 0 || s.indexOf(anchor, i + 1) >= 0) throw new Error('anchor missing or not unique: ' + anchor.slice(0, 40));
  return i;
};

const game = fs.readFileSync(path.join(dir, 'pinball.js'), 'utf8').trimEnd() + '\n\n';
const poster = fs.readFileSync(path.join(dir, 'poster.svg'), 'utf8').trim();

// 1. the game section right before the posters
let i = once(main, '\nconst POSTERS = {\n');
main = main.slice(0, i + 1) + game + main.slice(i + 1);
// 2. the poster as the first entry of POSTERS
i = once(main, '\nconst POSTERS = {\n') + '\nconst POSTERS = {\n'.length;
main = main.slice(0, i) + '  pinball: `' + poster + '`,\n' + main.slice(i);
// 3. one registry entry at the end of GAMES
const gStart = once(main, '\nconst GAMES = [\n');
const gEnd = main.indexOf('\n];\n', gStart);
if (gEnd < 0) throw new Error('end of GAMES not found');
const entry = "\n  {\n    id: 'pinball',\n    formatBest: (n) => t('pinball.best', { n: nf(n) }),\n    create: (host, ctx) => new PinballGame(host, ctx),\n  },";
let head = main.slice(0, gEnd).replace(/\s+$/, '');
if (!head.endsWith(',')) head += ',';
main = head + entry + main.slice(gEnd);

css = css.replace(/\s*$/, '\n') + fs.readFileSync(path.join(dir, 'pinball.css'), 'utf8').replace(/^\s*/, '\n');

fs.writeFileSync(mainPath, main);
fs.writeFileSync(cssPath, css);
console.log('inserted');
