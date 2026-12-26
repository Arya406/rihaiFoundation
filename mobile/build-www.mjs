// Copies the web app into mobile/www for the Android and iPhone builds.
import {cpSync,mkdirSync,rmSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url)),root=join(here,'..'),www=join(here,'www');
const SITE='https://rihaifoundation.com';

rmSync(www,{recursive:true,force:true});
cpSync(join(root,'app'),join(www,'app'),{recursive:true,filter:s=>!s.endsWith('sw.js')});
for(const f of ['images/logo/favicon.ico','images/hero-rihai.jpg']){
  if(!existsSync(join(root,f)))continue;
  mkdirSync(dirname(join(www,f)),{recursive:true});cpSync(join(root,f),join(www,f));
}
cpSync(join(here,'node_modules/@capacitor/core/dist/capacitor.js'),join(www,'app/capacitor-core.js'));
cpSync(join(here,'native.js'),join(www,'app/native.js'));

const page=join(www,'app/index.html');
let html=readFileSync(page,'utf8');
// No web analytics inside the store apps.
html=html.replace(/<script\b[^>]*>(?:(?!<\/script>)[\s\S])*?(googletagmanager|gtag\()(?:(?!<\/script>)[\s\S])*?<\/script>/g,'')
         .replace(/<script\b[^>]*googletagmanager[^>]*><\/script>/g,'')
         .replace(/<noscript>(?:(?!<\/noscript>)[\s\S])*?googletagmanager(?:(?!<\/noscript>)[\s\S])*?<\/noscript>/g,'');
// Website pages that are not part of the app open in the phone's browser.
html=html.replace(/href="\/(privacy-policy|academy|jan-seva)?"/g,(m,p)=>`href="${SITE}/${p||''}" target="_blank" rel="noopener"`);
const first=html.indexOf('<script src="/app/');
if(first<0)throw new Error('app scripts not found');
html=html.slice(0,first)+'<script src="/app/capacitor-core.js"></script>\n<script src="/app/native.js"></script>\n'+html.slice(first);
if(/googletagmanager\.com\/(gtm|gtag)/.test(html))throw new Error('analytics still present');
writeFileSync(page,html);
writeFileSync(join(www,'index.html'),'<!doctype html><meta charset="utf-8"><title>Rihai</title><script>location.replace("/app/index.html"+location.hash)</script>');
console.log('www ready');
