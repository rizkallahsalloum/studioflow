'use strict';
/** Verifies the Northstar review deliberately shares one visual component across locales. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const preview = read('src/components/ui/Primitives.tsx');
const css = read('src/components/ui/primitives.module.scss');
const review = read('src/features/v2/ClientJourney.tsx');
const asset = path.join(root, 'public/northstar/brand-guidelines-v2.png');
assert.equal((preview.match(/if\s*\(\s*isNorthstar\s*\)\s*return/g) || []).length, 1,
  'Northstar must render from exactly one shared image path, independent of locale');
assert(!preview.includes('isNorthstar&&ar') && !preview.includes('document--arabic'),
  'The Arabic-specific visual branch must not return');
assert(preview.includes('src="/northstar/brand-guidelines-v2.png"'),
  'Both locales must use the approved Northstar cover artwork');
assert(preview.includes('dir="ltr"') && preview.includes('locale===\'ar\''),
  'Keep brand artwork orientation stable while localizing its accessible description');
assert(fs.statSync(asset).size > 100_000, 'Northstar cover image is missing');
assert(!css.includes('.document--arabic'), 'Arabic preview must not have alternate visual sizing');
assert(css.includes('.document--northstar{position:relative;min-height:0;aspect-ratio:592/300;}'),
  'Shared cover must preserve its 592:300 aspect ratio');
assert(review.includes('<DocumentPreview brand={project?.client} title={review.title} version={review.version} compact/>'),
  'The client review should render the same preview component for either locale');
assert(review.includes('localizedEntity(review.title,locale)'),
  'File titles should be translated without replacing the visual structure');
assert(review.includes("type:'review/approve'") && review.includes("type:'review/request-changes'"),
  'The approval and changes-request behavior must remain wired');
console.log('PASS: Arabic and English share the same Northstar cover, dimensions, review controls and version-specific behavior.');
