// shoot.mjs variant for the slidesD layouts: presses KEY=a,b,c after load (KWAIT ms apart), 16:9 window, reports iframes and audio.
// usage: SHOOT_PORT=9444 KEY=ArrowRight,p node scripts/shoot-keys-d.mjs <url> <out-prefix> 1
const PORT=process.env.SHOOT_PORT||9333, W=+(process.env.SHOOT_W||1440), H=Math.round(W*9/16);
// SHOOT_WAIT=<ms>: capture that long after page load, to catch an animation mid-flight (default: wait for the end state)
const WAIT=process.env.SHOOT_WAIT?+process.env.SHOOT_WAIT:null;
import {spawn} from 'node:child_process';import fs from 'node:fs';
const [url,prefix,max='40']=process.argv.slice(2);
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+PORT,`--window-size=${W},${H}`,'--hide-scrollbars','--user-data-dir=/private/tmp/claude-501/s/643765813869/scratchpad/chrome-prof-'+PORT,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let tabs;for(let i=0;i<40;i++){try{tabs=await(await fetch('http://127.0.0.1:'+PORT+'/json')).json();break}catch{await sleep(250)}}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);pend.get(m.id)?.(m.result)};
const send=(method,params={})=>new Promise(r=>{pend.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
const ev=async x=>(await send('Runtime.evaluate',{expression:x,returnByValue:true})).result.value;
await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:W<600});
await send('Page.navigate',{url});await sleep(5000);
const errs=[];ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)});await send('Runtime.enable');await send('Page.reload');await sleep(WAIT===null?3500:WAIT);if(process.env.EVAL)await ev(process.env.EVAL);if(process.env.KEY){for(const k of process.env.KEY.split(',')){await send('Input.dispatchKeyEvent',{type:'keyDown',key:k,text:k===' '?' ':undefined});await send('Input.dispatchKeyEvent',{type:'keyUp',key:k});await sleep(+(process.env.KWAIT||400))}}
const h=await ev('Math.max(...[...document.querySelectorAll("*")].map(e=>e.scrollHeight))');console.log('height',h);
for(let i=0,y=0;y<h&&i<+max;i++,y+=H-50){
  await send('Input.dispatchMouseEvent',{type:'mouseWheel',x:W/2,y:H/2,deltaX:0,deltaY:i?H-50:0});await sleep(WAIT===null?1100:0);
  const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:55});
  fs.writeFileSync(`${prefix}${String(i).padStart(2,'0')}.jpg`,Buffer.from(data,'base64'));
}
console.log('iframes',await ev('document.querySelectorAll("iframe").length'),'stage iframes',await ev('document.querySelectorAll(".dk-stage iframe").length'));console.log('text',(await ev('document.body.innerText')).length);
fs.writeFileSync(prefix+'text.txt',await ev('document.body.innerText'));
console.log(errs.length?'PAGE ERRORS:\n'+errs.join('\n'):'no page errors');ws.close();chrome.kill();
