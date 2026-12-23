(()=>{
const t=(a,b)=>localStorage.lang==='pl'?b:a;const preview=sessionStorage.preview==='1',post=s=>chrome.webview.postMessage(s);
let stream,ready,resolveWrite,timeout,connected=false;
const home=()=>location.replace('/index.html');
const status=s=>{const el=document.querySelector('#deskState');if(el)el.textContent=s};
function fail(s){
 clearTimeout(timeout);sessionStorage.failure=s;post('close');home();
}
const port={
 getInfo:()=>({bluetoothServiceClassId:'aeac4a03-dff5-498f-843a-34487cf133eb'}),
 open(){
  port.readable=new ReadableStream({start(c){stream=c}});
  if(preview){status(t('Offline preview','Podgląd offline'));return Promise.resolve()}
  timeout=setTimeout(()=>fail(t('No response. Reconnect in Windows and close other headphone apps.','Brak odpowiedzi. Połącz ponownie w Windows i zamknij inne aplikacje sterujące.')),16000);
  return new Promise(resolve=>{ready=resolve;post('open '+sessionStorage.addr)});
 },
 close(){post('close');port.readable=null;clearTimeout(timeout)},
 writable:{getWriter(){return {write(frame){
  if(preview){simulate(frame);return Promise.resolve()}
  return new Promise(resolve=>{resolveWrite=resolve;post('tx '+btoa(String.fromCharCode(...frame)))});
 },close(){}}}}
};
window.deskPort=port;
chrome.webview.addEventListener('message',({data})=>{
 if(data==='open'){ready();status(t('Reading settings…','Odczyt ustawień…'))}
 if(data==='sent'&&resolveWrite)resolveWrite();
 if(data.startsWith('rx '))stream.enqueue(Uint8Array.from(atob(data.slice(3)),c=>c.charCodeAt(0)));
 if(data.startsWith('fail '))fail(t('Connection failed. Check Bluetooth and close other headphone apps.','Błąd połączenia. Sprawdź Bluetooth i zamknij inne aplikacje sterujące.'));
});
window.deskReceived=()=>{
 if(!preview&&!connected){connected=true;clearTimeout(timeout);status(t('Connected','Połączono'));}
};
function simulate(f){
 const cmd=f[3]+256*f[4];
 const responses={0xc007:["B170","B164","B175","B186","B192"].includes(modelBase)?[1,6,85]:[3,2,85,3,90,4,70],0xc042:[...new TextEncoder().encode('1.0.1.1')],0xc01e:[1,1,0],0xc00e:[1,1,1],0xc041:[2,0],0xc04e:[1,usesThreeStageBass()?5:4],0xc01f:[0],0xc050:[modelBase==="B189"?3:0],0xc04c:[0],0xc027:[0],0xc029:[0],0xc04f:[0,0]};
 let p=responses[cmd];if(!p&&cmd<0xf000)return;
 p=p||[0];const a=Uint8Array.from([85,96,1,f[3],f[4]&127,p.length,0,f[7],...p,0,0]);
 const crc=crc16(a.slice(0,-2));a[a.length-2]=crc&255;a[a.length-1]=crc>>8;
 setTimeout(()=>stream.enqueue(a),15);
}
})();
