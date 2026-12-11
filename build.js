// build.js — assemblerer FJELLBENK.html fra templates + assets
const fs=require('fs');
const p=b=>Buffer.from(b).toString('base64');
const rd=f=>fs.readFileSync(f,'utf8');

// 1) fix known typos
let a=rd('tpl_4a.js');
a=a.replace(/for\(let o=0;o<u\.length;o\+=buf\.length-\(fill\|\|0\)\)\{\}/,'');
let c=rd('tpl_4c.js');
c=c.replace('/oppsummer|summ|oversikt|oppgave|task|løs/si.test?q):/i.test(q)','/oppsummer|summ|oversikt|oppgave|task|løs/i.test(q)');
let d=rd('tpl_4d.js');
d=d.replace(/function setChip\(t,mode\)\{const p=\$\('mChip'\);\$\('statusText'\)&&\(\$\('statusText'\.textContent=t\);if\(p\)p\.className='chip'\+\(mode\?' '+mode:'\'\);const tx=\$\('cModel'\);if\(tx&&mode!=='busy'\)tx\.textContent=t\}/,
"function setChip(t,mode){const cp2=$('mChip');if(cp2){cp2.style.display='flex';cp2.className='chip'+(mode?' '+mode:'')}const tx=$('cModel');if(tx&&mode!=='busy')tx.textContent=t;$('pEng')&&($('pEng').textContent=W?('CPU · '+Wthr+' tråd'+(Wthr>1?'er':'')):'CPU');$('spN').textContent=model&&measured?measured.toFixed(1):'—'}");
d=d.replace(" localizede "," lokalizede ");
let e=rd('tpl_4e.js');
e=e.replace("WASM-maskineriet og PDF-leseren","WASM-maskineriet og PDF-leseren");
e=e.replace('Alt du trenger for localizede svar','Alt du trenger for lokale svar');
e=e.replace("// nett探测","// nett-sjekk");

// 2) rebuild boot model-check block safely
e=e.replace(/ try\{NETOK=false;const c0=await cachedMeta\(MODELS\[0\]\);if\(!c0&&HTTPED\)\{\}catch\(e\)\{\}\n[\s\S]*?if\(!await cachedMeta\(MODELS\[0\]\)&&S\.custom\.length\)/,
` let c0=null;try{c0=await cachedMeta(MODELS[0])}catch(_e){}
 if(!c0){try{const h=await lim(fetch(mUrl(MODELS[0]),{method:'HEAD'}),5000,'nettid');NETOK=!!h.ok;if(h.ok)bl('<span class="d">· nett oppdaget — nedlasting er mulig</span>');else bl('<span class="d">· ingen vei til HuggingFace — leter på disk</span>')}catch(_e){bl('<span class="w">· ingen nett — leter etter modell på disk</span>')}}
 if(!c0&&HTTPED){
  for(const s of MODELS[0].sibs){try{const h=await lim(fetch('./'+s,{method:'HEAD'}),4000,'sibling');if(h.ok){bl('<span class="o">✓ '+s+' funnet i mappen — lastes automatisk</span>');break}}catch(_e){}}}
 if(!await cachedMeta(MODELS[0])&&S.custom.length)`)
// 3) run(): remove nonexistent #run element refs
let b=rd('tpl_4b.js');
b=b.replace("$('run').classList&&$('run').classList.add('s');",'');
b=b.replace("$('run')&&$('run').classList.add('s');",'');

// 4) syntax check
const parts=[a,b,c,d,e];
fs.writeFileSync('_all.js',parts.join('\n;\n'));
try{require('child_process').execSync('node --check _all.js',{stdio:'pipe'});console.log('ALL JS OK')}
catch(err){console.log('SYNTAX FAIL:\n'+err.stderr.toString().slice(0,1500));process.exit(1)}

// 5) esbuild wllama -> ESM
require('child_process').execSync('npx esbuild dl/wllama-index.js --bundle --format=esm --outfile=dl/wllama-esm.js',{stdio:'inherit',cwd:'.'});
const wllama=rd('dl/wllama-esm.js');
const pdfjs=rd('node_modules/pdfjs-dist/build/pdf.min.js');
const pdfw=rd('node_modules/pdfjs-dist/build/pdf.worker.min.js');
const st=fs.readFileSync('dl/wllama-st.wasm');
const mt=fs.readFileSync('dl/wllama-mt.wasm');

// 6) HTML
let html=rd('tpl_1_head.html')+rd('tpl_2_body.html')+rd('tpl_3_over.html');
html=html.replace('__WLLAMA__',()=>wllama);
html=html.replace('__PDFJS__',()=>pdfjs);
html=html.replace('__PDFWORKER__',()=>pdfw);
html=html.replace('__WASMST__',()=>'data:application/wasm;base64,'+p(st));
html=html.replace('__WASMMT__',()=>'data:application/wasm;base64,'+p(mt));
let js=parts.join('\n;\n');
js=js.replace(/<\/script/gi,'<\\/script');
html=html.replace('<script>\n"use strict";\n</script>','<script>\n"use strict";\n'+js+'\n</script>');
fs.writeFileSync('FJELLBENK.html',html);
console.log('FJELLBENK.html:',(html.length/1e6).toFixed(1),'MB');
