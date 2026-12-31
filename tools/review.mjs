// Generate an interactive, offline review copy. Not a deployment artifact.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const output = process.argv[2] || resolve(root, 'dist', 'review.html');
const load = (p) => readFile(resolve(dist,p),'utf8');
const data = async (p,mime,base=dist) => 'data:'+mime+';base64,'+(await readFile(resolve(base,p))).toString('base64');
async function replaceAsync(str, regex, replacement) {
  const matches=[...str.matchAll(regex)];
  const values=await Promise.all(matches.map(replacement));
  let i=0;
  return str.replace(regex,()=>values[i++]);
}
let html=await load('index.html');
let css=await load('assets/styles/site.css');
css=await replaceAsync(css,/url\("\.\.\/fonts\/([^"]+)"\)/g,async m=>'url("'+await data('assets/fonts/'+m[1],'font/woff')+'")');
const choices=[
 ['Manrope','manrope-bold.woff',700],
 ['Jost','jost-bold.woff',700],
 ['Work Sans','work-sans-regular.woff',400],
 ['Work Sans','work-sans-bold.woff',700]
];
for(const [family,file,weight] of choices) css+='\n@font-face{font-family:'+family+';src:url("'+await data('design/fonts/'+file,'font/woff',root)+'") format("woff");font-weight:'+weight+';font-display:swap}';
css+=`
html[data-review-font="b"]{--heading:"Manrope",system-ui,sans-serif}
html[data-review-font="c"]{--heading:"Jost",system-ui,sans-serif;--body:"Work Sans",system-ui,sans-serif}
html[data-review-font="b"] .hero h1,html[data-review-font="c"] .hero h1{font-size:clamp(2.4rem,5.1vw,5.25rem);letter-spacing:-.055em}
@media(max-width:720px){html[data-review-font="b"] .hero h1,html[data-review-font="c"] .hero h1{font-size:clamp(2.5rem,9.5vw,4.5rem)}}
.review-bar{position:relative;z-index:10;background:#fff;border-bottom:1px solid #ccd4e8;padding:10px 0}
.review-bar .container{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.review-bar label{font-size:.86rem;font-weight:700}
.review-bar select{width:auto;max-width:100%;min-height:44px;padding:8px 12px;font-size:.88rem}
.review-bar p{font-size:.75rem;color:#536077}
`;
html=html.replace(/  <link rel="preload"[^>]+>\n/g,'').replace('<link rel="stylesheet" href="assets/styles/site.css">','<style>'+css+'</style>').replace(/  <script src="assets\/scripts\/[^"]+" defer><\/script>\n/g,'');
html=html.replace(/ srcset="[^"]+" sizes="[^"]+"/g,'');
html=await replaceAsync(html,/(src|href)="(assets\/images\/[^"]+)"/g,async m=>m[1]+'="'+await data(m[2],'image/webp')+'"');
html=html.replaceAll('href="./"','href="#main"');
const js=(await load('assets/scripts/coverage-data.js'))+'\n'+(await load('assets/scripts/site.js'));
html=html.replace('<body>','<body><div class="review-bar"><div class="container"><label for="review-font">Compare typography</label><select id="review-font"><option value="a">A · Barlow Condensed + Inter</option><option value="b">B · Manrope + Inter</option><option value="c">C · Jost + Work Sans</option></select><p>Development review only; switch the font across the entire homepage.</p></div></div>');
html=html.replace('</body>','<script>'+js+'\n'+`document.getElementById("review-font").addEventListener("change",e=>{document.documentElement.dataset.reviewFont=e.target.value;});`+'</script>\n</body>');
html=html.replace('<title>','<title>PREVIEW — ').replace('<meta name="robots" content="noindex,nofollow">','<meta name="robots" content="noindex,nofollow">\n  <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; font-src data:; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; form-action \'none\'; base-uri \'none\'">');
await writeFile(output,html);
console.log('Review generated: '+output);
