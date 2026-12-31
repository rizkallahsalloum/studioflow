'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'src/components/app-shell/AppShell.tsx'),'utf8');
const css=fs.readFileSync(path.join(root,'src/components/app-shell/shell.module.scss'),'utf8');
const navPart=source.slice(source.indexOf('const links:'),source.indexOf('function StudioMark'));
for(const label of ['Overview','Projects','Approvals','Tasks','Calendar','Files','Clients','Insights'])
 assert(navPart.includes(`'${label}'`),`Missing primary navigation: ${label}`);
for(const label of ['Settings','Help','Client portal'])
 assert(!navPart.includes(`'${label}'`),`${label} must not consume space in primary navigation`);
assert(source.includes('function AccountMenu('),'Account menu must exist for both desktop and mobile');
assert(source.includes('href="/settings" role="menuitem"'),'Settings should live in avatar dropdown');
assert(source.includes('href="/help" role="menuitem"'),'Help should live in avatar dropdown');
assert(source.includes('role="menuitemcheckbox" aria-checked={themeIsDark}'),'Theme menu toggle must express state');
assert(source.includes('aria-expanded={open}') && source.includes('aria-haspopup="menu"'),'Account menu trigger must expose state');
assert(source.includes("event.key==='Escape'") && source.includes("'ArrowDown','ArrowUp','Home','End'"),'Menu needs keyboard interaction');
assert(source.includes('document.addEventListener(\'pointerdown\',outside)'),'Menu should close on outside click');
assert(source.includes('href="/portal" className={s.shell__portalLink}'),'Client portal should be a labeled desktop-header action');
assert(source.includes('<Link href="/portal" onClick={()=>setMoreOpen(false)}>'),'Client portal should be reachable on mobile');
assert(source.includes('<AccountMenu/>') && source.includes('<AccountMenu compact/>'),'Avatar controls must work on desktop and mobile');
assert.equal((source.match(/locale==='en'\?'عربي':'EN'/g)||[]).length,2,'Preserve Arabic and EN labels');
assert(!source.includes('<MessageCircle') && !source.includes('shell__railFooter'),'No redundant portal bubble or sidebar utility controls');
assert(css.includes('gap:clamp(10px,1.8vh,20px)'),'Keep generous spacing for eight integrated navigation icons');
assert(css.includes('.shell__accountMenu') && css.includes('.shell__portalLink'),'Provide accessible menu and dedicated portal styling');
assert(css.includes('.shell__sidebar{') && css.includes('background:transparent;border:0;overflow:visible;'),'Rail must be integrated, transparent, and not internally scrollable');
const desktopShell=css.match(/\.shell\{([^}]*)\}/)?.[1]||'';
assert(desktopShell.includes('border-radius:36px'),'Workspace canvas should retain its unified rounded shell');
assert(!/box-shadow\s*:/.test(desktopShell),'Desktop shell should not have an outer shadow');
assert(css.includes('content:attr(data-label)') && source.includes('data-label={t(en,ar)}') && source.includes('aria-label={t(en,ar)}'),'Icon-only destinations need visible hover/focus labels and accessible names');
assert(css.includes('.shell__navLink--active .shell__navIcon') && css.includes('var(--sf-action-on-primary)'),'Selected icon should maintain contrast');
try{
 const ts=require('typescript');
 const file=ts.createSourceFile('AppShell.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 assert.equal(file.parseDiagnostics.length,0,`AppShell TSX syntax errors: ${file.parseDiagnostics.map(e=>e.messageText).join('; ')}`);
 console.log('PASS: AppShell TSX syntax valid.');
}catch(error){if(error.code!=='MODULE_NOT_FOUND')throw error;}
console.log('PASS: 8 primary links, avatar settings/help/theme, dedicated client portal, mobile parity, language and accessible keyboard controls.');
