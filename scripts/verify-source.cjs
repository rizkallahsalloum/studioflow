const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const app=path.join(root,'src/app');
const pages=[
 'page.tsx','projects/page.tsx','projects/[slug]/page.tsx','approvals/page.tsx','tasks/page.tsx',
 'calendar/page.tsx','files/page.tsx','clients/page.tsx','insights/page.tsx','settings/page.tsx',
 'help/page.tsx','portal/page.tsx','portal/review/[id]/page.tsx','portal/review/[id]/confirmation/page.tsx'
];
for(const page of pages)assert(fs.existsSync(path.join(app,page)),`Missing route ${page}`);
let importChecks=0;
function scan(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){
 const full=path.join(dir,item.name);if(item.isDirectory()){scan(full);continue;}
 if(!/\.tsx?$/.test(item.name))continue;
 const source=fs.readFileSync(full,'utf8');
 for(const [,specifier] of source.matchAll(/from\s+['"](@\/[^'"]+)['"]/g)){
  const target=path.join(root,'src',specifier.slice(2));
  assert(['.ts','.tsx','.scss'].some(ext=>fs.existsSync(target+ext)),`Unresolved import ${specifier} in ${full}`);
  importChecks++;
 }
}}scan(path.join(root,'src'));
assert(fs.statSync(path.join(root,'public/northstar/brand-guidelines-v2.png')).size>100000,'Northstar image asset missing');
const vars=fs.readFileSync(path.join(root,'src/styles/_tokens.scss'),'utf8');
for(const variable of ['--sf-surface-page','--sf-surface-card','--sf-action-primary','--sf-accent-primary','--sf-surface-blue','--sf-surface-warm'])assert(vars.includes(variable),`Missing token ${variable}`);
console.log(`PASS: ${pages.length} routes, ${importChecks} local imports, Northstar artwork, semantic tokens.`);
