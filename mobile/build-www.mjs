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
// No web analytics inside the store apps. Only the analytics <script> blocks go; the app's own script also
// mentions gtag (inside try), so match on what only the loaders contain.
html=html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/g,(all,attrs,body)=>
  /googletagmanager/.test(attrs)||/gtag\('js'|gtm\.start/.test(body)?'':all)
         .replace(/<noscript>(?:(?!<\/noscript>)[\s\S])*?googletagmanager(?:(?!<\/noscript>)[\s\S])*?<\/noscript>/g,'');
if(!/var API=/.test(html))throw new Error('the app script was lost');
// Website pages that are not part of the app open in the phone's browser.
html=html.replace(/href="\/(privacy-policy|academy|jan-seva)?"/g,(m,p)=>`href="${SITE}/${p||''}" target="_blank" rel="noopener"`);
// The app runs on localhost, so it must be told which server to use. RF_TEST=1 gives the test build (separate test data).
const LIVE='https://script.google.com/macros/s/AKfycbwAKtSufsQpu1Px3C4XS2sQ36u86obQeOeGXY1d6bM8g3zk2NHFGmyTDw1OMcpueKiN/exec';
const TEST='https://script.google.com/macros/s/AKfycbx-a7CUV3hxtX58GO6W_EDpWDq-ZdqdKUjuS4xJzvaU9njikdFEsgs-GIOqTTf8BSzl/exec';
const isTest=process.env.RF_TEST==='1';
if(!/var API=[^;]*;/.test(html))throw new Error('API line not found');
html=html.replace(/var API=[^;]*;/,`var API='${isTest?TEST:LIVE}';`);
if(isTest)html=html.replace(/<body[^>]*>/,m=>m+'<div style="background:#b45309;color:#fff;text-align:center;font:600 12px sans-serif;padding:4px">TEST APP - टेस्ट ऐप (असली डेटा नहीं)</div>');
// Already installed: no "install this app" button.
html=html.replace('</head>','<style>#instTop{display:none!important}</style></head>');
const first=html.indexOf('<script src="/app/');
if(first<0)throw new Error('app scripts not found');
html=html.slice(0,first)+'<script src="/app/capacitor-core.js"></script>\n<script src="/app/native.js"></script>\n'+html.slice(first);
if(/googletagmanager\.com\/(gtm|gtag)/.test(html))throw new Error('analytics still present');
writeFileSync(page,html);
writeFileSync(join(www,'index.html'),'<!doctype html><meta charset="utf-8"><title>Rihai</title><script>location.replace("/app/index.html"+location.hash)</script>');
console.log('www ready');
