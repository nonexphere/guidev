#!/usr/bin/env node
/**
 * Auditoria não destrutiva. Execute fora do repo ou em .audit tooling.
 * Requer: npm i --no-save playwright @axe-core/playwright
 * Uso: BASE_URL=http://127.0.0.1:5173 OUT=.audit/run node audit-playwright.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:5173';
const OUT = path.resolve(process.env.OUT ?? '.audit/runtime');
const routes = ['/', '/manifesto', '/artigos', '/projetos', '/iniciativas', '/instituto', '/biblioteca', '/contato', '/admin/login', '/ecossistema', '/laboratorio', '/arquiteturas', '/pesquisa', '/__invalid_audit_route__'];
const viewports = [{width:390,height:844},{width:768,height:1024},{width:1440,height:900},{width:1920,height:1080}];
const browserTypes = {chromium, firefox, webkit};
await fs.mkdir(path.join(OUT,'screenshots'), {recursive:true});
await fs.mkdir(path.join(OUT,'data'), {recursive:true});
const rows=[];
for (const [browserName, browserType] of Object.entries(browserTypes)) {
  let browser;
  try { browser=await browserType.launch({headless:true}); } catch (error) { rows.push({browser:browserName,result:'BLOQUEADO',error:String(error)}); continue; }
  for (const vp of viewports) for (const theme of ['dark','light']) {
    const context=await browser.newContext({viewport:vp, colorScheme:theme, reducedMotion:'no-preference'});
    const page=await context.newPage();
    for (const route of routes) {
      const record={browser:browserName,viewport:`${vp.width}x${vp.height}`,theme,route,console:[],pageErrors:[],badResponses:[]};
      page.on('console', m=>{ if(['error','warning'].includes(m.type())) record.console.push({type:m.type(),text:m.text()}); });
      page.on('pageerror', e=>record.pageErrors.push(String(e)));
      page.on('response', r=>{ if(r.status()>=400) record.badResponses.push({status:r.status(),url:r.url()}); });
      try {
        const response=await page.goto(new URL(route,BASE_URL).href,{waitUntil:'networkidle',timeout:45000});
        await page.evaluate(async()=>{ await document.fonts?.ready; });
        const audit=await page.evaluate(()=>{
          const imgs=[...document.images].map(img=>{ const r=img.getBoundingClientRect(); const cs=getComputedStyle(img); return {src:img.getAttribute('src'),currentSrc:img.currentSrc,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,renderedWidth:r.width,renderedHeight:r.height,objectFit:cs.objectFit,objectPosition:cs.objectPosition,loading:img.loading,broken:!img.complete||img.naturalWidth===0}; });
          const out=[...document.querySelectorAll('body *')].flatMap(el=>{ const r=el.getBoundingClientRect(); return (r.right>innerWidth+1||r.left<-1)?[{tag:el.tagName,id:el.id,className:String(el.className).slice(0,200),left:r.left,right:r.right,width:r.width}]:[]; }).slice(0,100);
          return {title:document.title,url:location.href,statusText:document.body.innerText.slice(0,300),scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth,images:imgs,outOfViewport:out,headings:[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h=>({tag:h.tagName,text:h.textContent?.trim()})),landmarks:[...document.querySelectorAll('header,nav,main,footer,article,aside')].map(e=>e.tagName)};
        });
        const axe=await new AxeBuilder({page}).analyze();
        const slug=(route==='/'?'home':route.replace(/^\//,'').replaceAll('/','__'));
        const name=`${slug}__local__${theme}__${vp.width}x${vp.height}__${browserName}.png`;
        await page.screenshot({path:path.join(OUT,'screenshots',name),fullPage:true,animations:'disabled'});
        Object.assign(record,{httpStatus:response?.status(),result:'DONE',audit,axe:{violations:axe.violations}});
      } catch(error) { Object.assign(record,{result:'ERROR',error:String(error)}); }
      rows.push(record);
    }
    await context.close();
  }
  await browser.close();
}
await fs.writeFile(path.join(OUT,'data','runtime-audit.json'),JSON.stringify(rows,null,2));
console.log(JSON.stringify({out:OUT,records:rows.length},null,2));
