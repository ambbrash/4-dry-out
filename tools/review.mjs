// Offline review; no network requests or real contact submissions.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const output = process.argv[2] || resolve(dist, 'review.html');
const load = p => readFile(resolve(dist,p),'utf8');
const data = async (p,mime) => 'data:'+mime+';base64,'+(await readFile(resolve(dist,p))).toString('base64');
async function replaceAsync(str, regex, replacement) {
  const values=await Promise.all([...str.matchAll(regex)].map(replacement));
  let i=0;
  return str.replace(regex,()=>values[i++]);
}
let html=await load('index.html');
html=html.replace(/(<form id="request-form" class="request-form") action="[^"]+" method="post"/,'$1 data-preview-only="true"')
  .replace('Send message</button>','Preview message</button>')
  .replace('You may be asked to verify that you’re human before your message is sent. <a href="/privacy/">Privacy</a>','Offline preview only. No message is sent.');
let css=await load('assets/styles/site.css');
css=await replaceAsync(css,/url\("\.\.\/fonts\/([^"]+)"\)/g,async m=>'url("'+await data('assets/fonts/'+m[1],'font/woff')+'")');
css=await replaceAsync(css,/url\("\.\.\/images\/([^"]+)"\)/g,async m=>'url("'+await data('assets/images/'+m[1],'image/webp')+'")');
html=html.replace(/ *<link rel="preload"[^>]+>\n?/g,'').replace('<link rel="stylesheet" href="assets/styles/site.css">','<style>'+css+'</style>').replace(/  <script src="assets\/scripts\/[^"]+" defer><\/script>\n/g,'');
html=html.replace(/ srcset="[^"]+" sizes="[^"]+"/g,'');
html=await replaceAsync(html,/(src|href)="(assets\/images\/[^"]+)"/g,async m=>m[1]+'="'+await data(m[2],'image/webp')+'"');
const offlineRoutes = {'/':'#main','/services/':'#services','/services/water-extraction/':'#extraction','/services/structural-drying/':'#drying','/services/disinfection/':'#disinfection','/equipment-rental/':'#rental','/about/':'#about','/contact-us/':'#contact','/contact-us/#coverage':'#coverage'};
html=html.replace(/href="(\/[^"]*)"/g,(m,path)=>offlineRoutes[path] ? 'href="'+offlineRoutes[path]+'"' : m);
html=html.replace('<a href="/privacy/">Privacy</a>','');
html=html.replace(/<iframe class="territory-map"[^>]*><\/iframe>/,'<div class="territory-map" style="display:grid;place-items:center;padding:1.5rem;color:#13152f;text-align:center">Interactive map available in the online preview. Open Google Maps below to view the region.</div>');
const js=(await load('assets/scripts/coverage-data.js'))+'\n'+(await load('assets/scripts/site.js'));
html=html.replace('</body>','<script>'+js+'</script>\n</body>');
html=html.replace('<title>','<title>PREVIEW — ').replace('<meta name="robots" content="noindex,nofollow">','<meta name="robots" content="noindex,nofollow">\n  <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; font-src data:; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; form-action \'none\'; base-uri \'none\'">');
await writeFile(output,html);
console.log('Review generated: '+output);
