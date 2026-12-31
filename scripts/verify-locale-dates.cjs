'use strict';
/** Locale/date regression checks that can run before installing Next dependencies. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const ts = (() => {
  try { return require('typescript'); }
  catch { return null; } // Basic checks still run before npm install.
})();
const root = path.resolve(__dirname, '..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const source = read('src/domain/logic.ts');
assert(!source.includes("document.documentElement.lang ==="), 'Date formatter must not inspect an asynchronously updated document lang');
assert(source.includes("locale === 'ar' ? 'ar-EG' : 'en-US'"), 'Date must format with an explicit locale argument');
const callers = [
  'src/features/v2/ClientJourney.tsx',
  'src/features/v2/V2Parts.tsx',
  'src/features/v2/MainScreens.tsx',
  'src/features/v2/SecondaryScreens.tsx',
  'src/components/ui/Primitives.tsx'
];
for (const file of callers) {
  const content = read(file);
  assert(!content.includes('dateLabel(review.dueDate)') && !content.includes('dateLabel(review.sentAt)'), `${file} has an implicit review date locale`);
  assert(content.includes('dateLabel(') && content.includes(', locale)'), `${file} needs explicit locale propagation`);
}
const client = read('src/features/v2/ClientJourney.tsx');
assert(client.includes("locale==='en'?'عربي':'EN'"), 'Client review must show عربي for Arabic and EN for English');
const shell = read('src/components/app-shell/AppShell.tsx');
assert.equal((shell.match(/locale==='en'\?'عربي':'EN'/g) || []).length, 2, 'Desktop and mobile app language switchers must show عربي / EN');
assert(client.includes("dateLabel(review.dueDate, locale)"), 'English review due date must follow React locale');
assert(client.includes("dateLabel(review.sentAt, locale)"), 'English shared date must follow React locale');
assert(client.includes('dateLabel(review.decidedAt??\'2026-11-18\', locale)'), 'Decision receipt dates must follow React locale');
if (ts) {
  for (const file of callers) {
    const fileSource = read(file);
    const sf = ts.createSourceFile(file, fileSource, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    assert.equal(sf.parseDiagnostics.length,0, `${file} must parse successfully`);
    const visit = node => {
      if (ts.isCallExpression(node) && node.expression.getText(sf) === 'dateLabel')
        assert.equal(node.arguments.length, 2, `${file} contains dateLabel() without an explicit locale`);
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
  const js = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  const sandbox={exports:{},require(spec){if(spec==='./fixtures')return {DEMO_DATE:'2026-11-18',seedState:{}};throw Error('Unexpected module '+spec)}};
  vm.runInNewContext(js, sandbox);
  const dateLabel = sandbox.exports.dateLabel;
  const en=dateLabel('2026-11-20','en');
  const ar=dateLabel('2026-11-20','ar');
  assert.match(en,/Nov/);
  assert.doesNotMatch(en,/\p{Script=Arabic}/u);
  assert.match(ar,/\p{Script=Arabic}/u);
  assert.equal(dateLabel('2026-11-20'),en);
  sandbox.document={documentElement:{lang:'ar'}};
  assert.equal(dateLabel('2026-11-20','en'),en,'English dates should not depend on stale Arabic DOM lang');
  sandbox.document={documentElement:{lang:'en'}};
  assert.equal(dateLabel('2026-11-20','ar'),ar,'Arabic dates should not depend on stale English DOM lang');
  console.log(`PASS: EN ${en}, AR ${ar}; all date callers explicit; date locale independent of document lang.`);
} else {
  console.log('PASS: Static localization checks. Install TypeScript to run dynamic date and AST checks.');
}
