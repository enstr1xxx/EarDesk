(()=>{
const $=id=>document.getElementById(id),q=s=>document.querySelector(s);let pl=localStorage.lang==='pl';const t=(a,b)=>pl?b:a;
let model=FASTPAIR_MODELS[localStorage.sku]||JSON.parse(localStorage.model),demo=sessionStorage.preview==='1',name=model.name.replace(/^(Buds Pro|Neckband Pro)$/,'CMF $1').replace(/^Ear /,'Nothing Ear ').replace('Nothing ear','Nothing Ear');
const single=['B170','B164','B175','B186','B192'].includes(model.base);
const d=document.createElement('main');d.id='desk';document.body.append(d);document.documentElement.lang=t('en','pl');
const icons={
back:'M20 12H4m7-7-7 7 7 7',plus:'M4 12h16M12 4v16',anc:'M5 19a10 10 0 1 1 14 0 M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
trans:'M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0 M3 18h.1M2 13h.1M3 8h.1M7 4h.1M12 2h.1M17 4h.1M21 8h.1M22 13h.1M21 18h.1',
off:'M3 3l18 18M5 19a10 10 0 0 1-2-10M9 3a10 10 0 0 1 12 12',
spatial:'M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M3 7q-3 5 0 10M21 7q3 5 0 10',
eq:'M2 15v2m4-8v6m4-10v15m4-11v6m4-11v8m4-6v2',controls:'M4 12a8 8 0 0 1 8-9M5 16v.2M12 15V8a2 2 0 0 1 4 0v5q6-1 6 4v5M12 16l-2-2q-4-1-2 3l4 5',
dual:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
settings:'M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
about:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 7v.2M10 11h2v6m-2 0h4',
find:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
next:'M9 5l7 7-7 7',bass:'M3 10v4m5-7v10m5-13v16m5-13v10m5-7v4',close:'M5 5l14 14M5 19 19 5'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const words={'On':'Wł.','Off':'Wył.','Fixed':'Stały','Head Tracked':'Śledzenie głowy','Concert':'Koncert','Theatre':'Kino','Game':'Gra','Left':'Lewa','Right':'Prawa','Smart dial':'Pokrętło','Noise Cancellation':'Redukcja hałasu','Transparency':'Otoczenie','Spatial Audio':'Dźwięk przestrzenny','Controls':'Sterowanie','Equalizer':'Korektor','Low Lag Mode':'Niskie opóźnienie','Device Settings':'Ustawienia urządzenia','About':'Informacje','Dual Connection':'Dwa urządzenia','Find my earbuds':'Znajdź słuchawki','High':'Silna','Mid':'Średnia','Low':'Słaba','Adaptive':'Adaptacyjna','Bass Enhance':'Wzmocnienie basu','My devices':'Moje urządzenia','High-quality audio':'Jakość dźwięku','Ear tip fit test':'Test dopasowania','In-ear detection':'Wykrywanie w uchu','Firmware version':'Wersja oprogramowania','Bluetooth address':'Adres Bluetooth','Hardware variant':'Wariant sprzętowy','Customisable':'Konfigurowalne','Not customisable':'Stałe funkcje','No action':'Brak akcji','Play/Pause':'Odtwórz / wstrzymaj','Play / Pause':'Odtwórz / wstrzymaj','Skip Forward':'Następny utwór','Skip Back':'Poprzedni utwór','Voice Assistant':'Asystent głosowy','Noise control':'Kontrola hałasu','Volume up':'Głośniej','Volume down':'Ciszej','Volume control':'Głośność','Answer calls':'Odbierz połączenie','Hang up calls / Decline incoming calls':'Zakończ / odrzuć połączenie','DOUBLE TAP':'Dotknij dwa razy','TRIPLE TAP':'Dotknij trzy razy','TAP & HOLD':'Dotknij i przytrzymaj','DOUBLE TAP & HOLD':'Dotknij dwukrotnie i przytrzymaj','SINGLE PRESS':'Naciśnij raz','DOUBLE PRESS':'Naciśnij dwa razy','TRIPLE PRESS':'Naciśnij trzy razy','PRESS & HOLD':'Naciśnij i przytrzymaj','ROTATE':'Obróć','2x pinch':'Ściśnij dwa razy','3x pinch':'Ściśnij trzy razy','Pinch and hold':'Ściśnij i przytrzymaj','2x pinch and hold':'Ściśnij dwa razy i przytrzymaj','1x Pinch':'Ściśnij raz','Balanced':'Balans','More Bass':'Więcej basu','More Treble':'Więcej góry','Voice':'Głos','Custom':'Własny','Advanced':'Zaawansowany','Enhance vocals':'Wokale','Classical':'Klasyczna','Electronic':'Elektroniczna','Close':'Zamknij','Cancel':'Anuluj','Confirm':'Potwierdź','Start':'Uruchom','Save':'Zapisz','Done':'Gotowe','Yes':'Tak','No':'Nie','Reboot':'Uruchom ponownie','Earbuds reboot required':'Wymagany restart słuchawek','Turning on/off dual connection requires rebooting the earbuds':'Zmiana wymaga ponownego uruchomienia słuchawek.','Personal Sound Profile':'Osobisty profil dźwięku','Personalized ANC':'Personalizowane ANC','Audio Quality':'Jakość dźwięku','Low lag mode on/off':'Przełącz niskie opóźnienie','Lock / Unlock the knob':'Zablokuj / odblokuj pokrętło','DOUBLE PRESS & HOLD':'Naciśnij dwukrotnie i przytrzymaj','Play / Pause music':'Odtwórz / wstrzymaj muzykę','Answer / Hang up calls':'Odbierz / zakończ rozmowę'};
Object.assign(words,{'Change gesture':'Zmień gest','Noise cancellation':'Redukcja hałasu','Decline incoming calls':'Odrzuć połączenie','Decline Incoming call':'Odrzuć połączenie','Decline incoming call':'Odrzuć połączenie','Hang up calls / Decline Incoming call':'Zakończ / odrzuć połączenie','Declines calls':'Odrzuć połączenia','During calls: Mute / unmute Mic':'Podczas rozmowy wycisz lub włącz mikrofon','Play/pause':'Odtwórz / wstrzymaj','Case button':'Przycisk etui','Media':'Multimedia','Calls':'Połączenia','Manage devices':'Zarządzaj urządzeniami','Disconnect':'Rozłącz','Connect':'Połącz','Connected':'Połączono','Disconnected':'Rozłączono','Apply':'Zastosuj','Reset':'Przywróć','Retry':'Ponów','Okay':'OK','Attention':'Uwaga','Warning':'Uwaga','High Quality Audio':'Jakość dźwięku','Advanced EQ':'Zaawansowany korektor','Advanced EQ is enabled. Tap to edit.':'Zaawansowany korektor jest aktywny. Kliknij, aby edytować.','Advanced EQ is enabled.':'Zaawansowany korektor jest aktywny.',"Don't remove your earbuds.":'Nie wyjmuj słuchawek.','Microphone':'Mikrofon','Bass':'Bas','Treble':'Wysokie tony','Long Battery Life Mode':'Oszczędzanie energii','Call Transparency':'Otoczenie podczas rozmów','Long press':'Przytrzymanie','Anti-leakage Mode':'Ograniczanie wycieku dźwięku','Voice assistant':'Asystent głosowy'});
Object.assign(words,{'Frequency':'Częstotliwość','Q Factor':'Dobroć Q','Anti-leakage mode':'Ograniczanie wycieku dźwięku','Flat EQ is enabled':'Płaski korektor jest włączony','Rebooting...':'Ponowne uruchamianie…','Auto-transparency mode':'Automatyczny tryb otoczenia','Flat EQ is on':'Płaski korektor jest włączony','Launch Test':'Rozpocznij test','No remembered devices found.':'Brak zapamiętanych urządzeń.','Dirac Opteo is not available when LDAC is activated.':'Wyłącz LDAC, aby użyć Dirac Opteo.','Turning on/off Long Battery Life Mode requires rebooting the earbuds':'Zmiana oszczędzania energii wymaga ponownego uruchomienia słuchawek.','Mic Mode':'Tryb mikrofonu','Change case color':'Zmień kolor diody etui','Click the bar above to select a color':'Kliknij pasek powyżej, aby wybrać kolor','Battery - High Level':'Bateria – wysoki poziom','Battery - Mid Level':'Bateria – średni poziom','Battery - Low Level':'Bateria – niski poziom','Charging - Charging':'Ładowanie','Charging - Fully charged':'Naładowano','Call controls':'Obsługa połączeń','Walkie Talkie Mode':'Tryb krótkofalówki','Skip back':'Poprzedni utwór','Skip forward':'Następny utwór','Change ANC type':'Zmień tryb ANC','Play / pause':'Odtwórz / wstrzymaj','Audio quality':'Jakość dźwięku','Low latency mode':'Niskie opóźnienie','Decline calls':'Odrzuć połączenia','Single press':'Naciśnij raz','Double press':'Naciśnij dwa razy','Triple press':'Naciśnij trzy razy','Press and hold':'Naciśnij i przytrzymaj','Rotate':'Obróć'});
const originals=new WeakMap();
const tr=s=>pl?words[s]||s:s;
const labels={home:'My devices',settings:'Device Settings',controls:'Controls',eq:'Equalizer',about:'About',find:'Find my earbuds',dual:'Dual Connection',bass:model.name.includes('CMF')?'Ultra Bass':'Bass Enhance'};
let view='home',side='l',last='',levels={};
let batteryTimer;
function reportPower(){
 if(demo)return;
 clearTimeout(batteryTimer);
 batteryTimer=setTimeout(()=>{
  const values=single||levels.s!==undefined?[levels.s]:[levels.l,levels.c,levels.r];
  chrome.webview.postMessage('battery '+values.map(n=>Number.isFinite(n)?n:-1).join(','));
 },80);
}
const originalBattery=window.setBattery;window.setBattery=(id,p)=>{levels[id]=p;reportPower();originalBattery(id,p)};
const pop=$('popup_container'),eq=$('pages_container_two'),gest=$('test'),park=$('container_one');
if(pop)document.body.append(pop);
$('device_loading_overlay')?.remove();
park.inert=true;
function localize(root){
 if(!root)return;let it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
 while(n=it.nextNode()){const k=n.data.trim();if(pl&&Object.hasOwn(words,k)&&words[k]!==k){if(n.parentElement?.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=n.parentElement.value;originals.set(n,k);n.data=words[k]}else if(!pl&&originals.has(n))n.data=originals.get(n)}
}
if(pop)new MutationObserver(()=>localize(pop)).observe(pop,{childList:true,subtree:true});
d.innerHTML='<header><div class="dhead"><button id="return" class="round">'+icon('back')+'</button><h1 id="heading"></h1></div><div class="dhead"><span class="label" id="deskState">'+t('Connecting…','Łączenie…')+'</span><select class="lang" id="language" aria-label="Language"><option value="en">English</option><option value="pl">Polski</option></select></div></header><div class="layout"><article class="hero"><div class="dnav" id="saved"></div><img class="product" id="heroPic"><h2 id="heroTitle"></h2><div class="meters"></div></article><section class="stack" id="cards"></section></div><footer><span>Ear Desk by ENSTERRR</span><button class="smallbtn" id="exit"></button></footer>';
const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
function enter(el,from='translateY(12px)',time=260){
 if(!motion()||!el)return;
 el.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration:time,easing:'cubic-bezier(.2,.8,.25,1)'});
}
function swapImage(img,path){
 if(img.getAttribute('src')===path)return;
 img.onload=()=>enter(img,'scale(.96)',320);
 img.src=path;
}
const modal=document.createElement('dialog');
modal.id='question';
modal.setAttribute('aria-labelledby','questionTitle');
modal.setAttribute('aria-describedby','questionText');
modal.innerHTML='<div class="art"></div><h2 id="questionTitle"></h2><p id="questionText"></p><div class="actions"><button type="button" class="secondary" autofocus></button><button type="button" class="primary"></button></div>';
d.append(modal);
const art=modal.querySelector('.art'),cancel=modal.querySelector('.secondary'),accept=modal.querySelector('.primary');
let action=null,closing=false,fitTimer,fitPending=false;
function dismiss(yes=false){
 if(!modal.open||closing)return;
 closing=true;fitPending=false;clearTimeout(fitTimer);
 const run=yes?action:null;action=null;
 const finish=()=>{modal.close();closing=false;modal.classList.remove('closing');if(run)run();sync()};
 if(!motion()){finish();return}
 modal.classList.add('closing');setTimeout(finish,145);
}
modal.oncancel=e=>{e.preventDefault();dismiss()};
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
cancel.onclick=()=>dismiss();
function ask(title,body,verb,images,callback){
 if(modal.open)return;
 action=callback;art.replaceChildren();
 for(const path of images){
 const img=new Image();img.alt='';img.src=path;art.append(img)
 }
 if(!images.length)art.innerHTML=icon('close');
 $('questionTitle').textContent=title;$('questionText').textContent=body;
 cancel.textContent=t('Cancel','Anuluj');accept.textContent=verb;
 accept.disabled=false;accept.onclick=()=>dismiss(true);
 modal.showModal();cancel.focus({preventScroll:true});
}
function fitResult(message){
 if(!fitPending||!modal.open)return;
 fitPending=false;clearTimeout(fitTimer);art.classList.remove('testing');
 $('questionText').textContent=message;
 accept.disabled=false;accept.textContent=t('Test again','Powtórz test');
}
window.addEventListener('desk-fit-result',({detail:[left,right]})=>{
 const result=left>1||right>1||left==null||right==null?t('Check that both earbuds are connected and in your ears.','Sprawdź, czy obie słuchawki są połączone i założone.'):
 left&&right?t('Adjust both earbuds or try another tip size.','Popraw obie słuchawki lub zmień rozmiar końcówek.'):
 left?t('Adjust the left earbud or try another tip size.','Popraw lewą słuchawkę lub zmień rozmiar końcówki.'):
 right?t('Adjust the right earbud or try another tip size.','Popraw prawą słuchawkę lub zmień rozmiar końcówki.'):
 t('Both ear tips fit well.','Obie końcówki są dobrze dopasowane.');
 fitResult(result)
});
window.addEventListener('desk-fit-open',()=>{
 if(modal.open)return;
 ask(tr('Ear tip fit test'),t('Put both earbuds in your ears, then start the test.','Załóż obie słuchawki, a następnie rozpocznij test.'),t('Start test','Rozpocznij test'),[model.leftImg,model.rightImg]);
 cancel.textContent=t('Done','Gotowe');
 accept.onclick=()=>{
 if(closing||fitPending)return;
 fitPending=true;art.classList.add('testing');accept.disabled=true;
 $('questionText').textContent=t('Keep both earbuds in while the test runs.','Nie wyjmuj słuchawek podczas testu.');
 if(demo){fitTimer=setTimeout(()=>fitResult(t('Preview only. Connect your earbuds to test the fit.','To podgląd. Połącz słuchawki, aby sprawdzić dopasowanie.')),1200);return}
 fitTimer=setTimeout(()=>fitResult(t('No result received. Check the connection and try again.','Brak wyniku. Sprawdź połączenie i spróbuj ponownie.')),20000);
 launchEarFitTest()
 }
});
modal.addEventListener('close',()=>art.classList.remove('testing'));
if(pop)new MutationObserver(()=>{if(pop.style.zIndex==='1000')enter($('popup_content'),'translateY(9px) scale(.98)',200)}).observe(pop,{attributes:true,attributeFilter:['style']});

const home=()=>{
 $('return').disabled=$('exit').disabled=true;
 $('deskState').textContent=t('Returning…','Powrót…');
 location.replace('/index.html');
};
$('language').value=t('en','pl');$('language').onchange=e=>{localStorage.lang=e.target.value;pl=localStorage.lang==='pl';document.documentElement.lang=localStorage.lang;$('deskState').textContent=demo?t('Offline preview','Podgląd offline'):firmwareVersion?t('Connected','Połączono'):t('Connecting…','Łączenie…');$('exit').textContent=demo?t('Exit preview','Zakończ podgląd'):t('Disconnect','Rozłącz');$('return').title=t('Back','Wstecz');localize(eq);localize(gest);render()};
$('exit').textContent=demo?t('Exit preview','Zakończ podgląd'):t('Disconnect','Rozłącz');$('exit').onclick=home;
$('return').onclick=()=>view==='home'?home():navigate(view==='find'?'settings':'home');
$('return').title=t('Back','Wstecz');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&!document.querySelector('#appPrefs[open]')){if(pop?.style.zIndex==='1000')closePopUp();else if(view!=='home')$('return').click()}});
function button(parent,cls,html,fn){let b=document.createElement('button');b.className=cls;b.innerHTML=html;b.onclick=()=>{fn();sync()};parent.append(b);return b}
function block(parent,cls,html=''){let el=document.createElement('div');el.className=cls;el.innerHTML=html;parent.append(el);return el}
const cards=$('cards'),toggle=b=>'<i class="toggle '+(b?'on':'')+'"></i>',onOff=b=>tr(b?'On':'Off');
const homeThumb=button($('saved'),'thumb on','<img src="'+model.duoImg+'">',()=>navigate('home'));homeThumb.title=name;
window.deskLanguage($('language'));
if(!demo)chrome.webview.addEventListener('message',({data})=>{
 if(typeof data!=='string'||!data.startsWith('colour '))return;
 const [,addr,id]=data.split(' '),detected=FASTPAIR_MODELS[id];
 if(addr!==sessionStorage.addr||detected?.name!==model.name)return;
 const current=model.altBase||model.base;
 const actual=detected.altBase||detected.base;
 localStorage.setItem('fastpair:'+addr,id);
 const manual=localStorage.getItem('manual:'+model.name)===current;
 const v=manual?current:actual;
 const key=v===actual?id:Object.keys(FASTPAIR_MODELS).find(k=>{
  const m=FASTPAIR_MODELS[k];
  return m.name===model.name&&(m.altBase||m.base)===v&&m.duoImg.split('_')[1]===detected.duoImg.split('_')[1];
 });
 if(!key)return;
 // The profile controls the static UI and wire commands, so initialise it afresh once.
 if(v!==current){
  if(sessionStorage.correctedProfile===addr)return;
  sessionStorage.correctedProfile=addr;
  localStorage.setItem('variant:'+model.name,v);
  localStorage.setItem('color:'+v,key);
  localStorage.sku=key;localStorage.model=JSON.stringify(detected);
  location.reload();
  return;
 }
 model=FASTPAIR_MODELS[key];
 localStorage.setItem('detected:'+addr,key);
 localStorage.setItem('color:'+v,key);
 localStorage.sku=key;localStorage.model=JSON.stringify(model);
 homeThumb.querySelector('img').src=model.duoImg;
 last='';sync();
});
if(!demo)for(const n of new Set(Object.values(FASTPAIR_MODELS).map(m=>m.name))){
 if(n===model.name||!localStorage.getItem('addr:'+n))continue;
 const row=Object.entries(FASTPAIR_MODELS).find(([,m])=>m.name===n&&(m.altBase||m.base)===localStorage.getItem('variant:'+n));
 if(!row)continue;
 const id=localStorage.getItem('color:'+(row[1].altBase||row[1].base))||row[0];
 button($('saved'),'thumb','<img src="'+FASTPAIR_MODELS[id].duoImg+'">',()=>{delete sessionStorage.correctedProfile;sessionStorage.addr=localStorage.getItem('addr:'+n);sessionStorage.preview='0';localStorage.last=n;switchViewFromModelID(FASTPAIR_MODELS[id],id)}).title=n;
}
function line(label,ico,fn,value='',sw=null){
 let el=fn?button(cards,'line','',fn):block(cards,'line');
 if(ico)el.innerHTML=icon(ico);let b=document.createElement('b');b.textContent=tr(label);el.append(b);
 if(value){let v=document.createElement('span');v.textContent=value;el.append(v)}
 if(sw!=null)el.insertAdjacentHTML('beforeend',toggle(sw));else if(fn)el.insertAdjacentHTML('beforeend',icon('next'));return el;
}
function tile(parent,k,value,fn,sw=null){
 const el=button(parent,'tile','<b>'+tr(labels[k]||k)+'</b><small></small>'+(sw===null?icon(k):toggle(sw)),fn);
 el.querySelector('small').textContent=value;return el;
}
function modes(title,items,current,fn){
 let box=block(cards,'surface','<h3>'+tr(title)+'</h3>');const modes=block(box,'modes');
 for(const [idx,label,ico] of items)button(modes,'mode '+(idx===current?'on':''),'<i>'+icon(ico)+'</i>'+tr(label),()=>fn(idx));
 return box
}
function goSide(s){if(side===s)return;side=s;loadCurrentGestures(side);render();enter(gest,'translateX(10px)')}
function navigate(v){
 if(view==='find'&&v!=='find'){
 for(const k of (single||model.base==='B181'?['c']:['l','r']))if(ringing(k)){ringBuds(false,k==='l');setRingButtonState(keyFor(k),false)}
 }
 const back=v==='home'||view==='find';view=v;side='l';if(v==='controls'&&typeof loadCurrentGestures==='function')loadCurrentGestures(side);window.scrollTo(0,0);last='';sync();enter(cards,back?'translateX(-15px)':'translateX(15px)');enter($('heading'),'translateY(5px)',210)}
const checked=id=>!!$(id)?.checked;
function eqName(){return tr([...document.querySelectorAll('.eq-button')].find(e=>/white|255, 255, 255/.test(e.style.backgroundColor))?.textContent.trim()||'—')}
const hasBass=()=>typeof bass_enhance!=='undefined'&&!!$('selector_bass');
const isBass=()=>hasBass()&&!!bass_enhance[0];
function changeBass(){
 if(!isBass()&&!bass_enhance[1])setBassLevel(1,false);
 setBassEnhance(isBass()?0:1,true)
}
function main(){
 if((modelSpecs?.ancLevel||model.base==='B157'&&firmwareVersion.split('.')[2]==='2')&&typeof ANC_type!=='undefined'){
 const list=[[0,'Noise Cancellation','anc']];if(ancHasTransparency())list.push([1,'Transparency','trans']);list.push([2,'Off','off']);
 let box=modes('Noise Cancellation',list,ANC_type,setANC);
 if(ANC_type===0&&ancHasStrengthControl()&&!['B168','B157'].includes(model.base)){
 const group=block(box,'strength');
 for(const [i,s,l] of [[3,0,'High'],[4,2,'Mid'],[5,1,'Low'],[6,3,'Adaptive']]){
 if(i===4&&!ancHasMidStrength()||i===6&&!ancHasAdaptiveStrength())continue;
 button(group,typeof ANC_strength!=='undefined'&&ANC_strength===s?'selected':'',tr(l),()=>setANC(model.base==='B181'?(s===0?4:3):i))
 }}
 }
 if($('spatial_audio_row')){
 const indices=availableSpatialAudioIndexes();
 if(indices.length===2)modes('Spatial Audio',indices.reverse().map(i=>[i,SPATIAL_AUDIO_MODES[i].name,i?'spatial':'off']),currentSpatialAudioMode,selectSpatialAudioMode);
 else line('Spatial Audio','spatial',openSpatialAudioPicker,tr(SPATIAL_AUDIO_MODES[currentSpatialAudioMode].name));
 }
 const tiles=block(cards,'tiles');
 if(hasBass()){
 const b=tile(tiles,'bass',isBass()?t('Level ','Poziom ')+bass_enhance[1]:tr('Off'),()=>navigate('bass'),isBass());
 b.querySelector('.toggle').onclick=e=>{e.stopPropagation();changeBass();sync()}
 }
 if(eq)tile(tiles,'eq',eqName(),()=>navigate('eq'));
 if(gest&&typeof loadCurrentGestures==='function')tile(tiles,'controls',single?t('Buttons','Przyciski'):t('Gestures','Gesty'),()=>navigate('controls'));
 if($('low_latency'))tile(tiles,'Low Lag Mode',onOff(checked('low_latency')),()=>$('low_latency').click(),checked('low_latency'));
 if($('dual_connect_enable'))tile(tiles,'dual',onOff(checked('dual_connect_enable')),()=>navigate('dual'));
 tile(tiles,'settings','',()=>navigate('settings'));tile(tiles,'about',name,()=>navigate('about'));
}

function settings(){
 if(typeof selectCaseColorPopup==='function')line(t('Case light','Dioda etui'),'settings',selectCaseColorPopup);
 if($('audio_codec_row')){
 line('High-quality audio','eq',openAudioCodecPicker,$('audio_codec_current_label').textContent);
 block(cards,'hint',t('The playback device must also support the selected codec.','Urządzenie odtwarzające musi obsługiwać wybrany kodek.'));
 }
 if($('in_ear')){
 line('In-ear detection','controls',()=>$('in_ear').click(),'',checked('in_ear'));
 block(cards,'hint',t('Pause when you take an earbud out and resume when you put it back.','Wstrzymaj odtwarzanie po wyjęciu słuchawki i wznów po jej założeniu.'));
 }
 const seen=new Set(['low_latency','in_ear','dual_connect_enable']);
 for(const el of park.querySelectorAll('.settings-switch-container input[type=checkbox],#personalizedANC')){
 if(seen.has(el.id)||el.closest('[style*="display: none"]'))continue;
 const text=el.closest('.settings-switch-container')?.querySelector('.settings-switch-label')?.textContent.trim();
 if(text){seen.add(el.id);line(text,'settings',()=>el.click(),'',el.checked)}
 }
 for(const row of park.querySelectorAll('[id$="_row"][onclick]')){
 if(['spatial_audio_row','audio_codec_row'].includes(row.id))continue;
 const label=row.querySelector('.settings-switch-label')?.textContent.trim();
 if(label)line(label,'settings',()=>row.click());
 }
 if(q('[onclick*="showEarTipTestDialog"]'))line('Ear tip fit test','anc',showEarTipTestDialog);
 line('Find my earbuds','find',()=>navigate('find'));
 line(t('Forget device','Zapomnij urządzenie'),'close',()=>{
 ask(t('Forget device?','Zapomnieć urządzenie?'),t('Remove this device from Ear Desk? Windows will keep the Bluetooth pairing.','Usunąć urządzenie z Ear Desk? Parowanie Bluetooth w Windows pozostanie bez zmian.'),t('Forget','Zapomnij'),[model.duoImg],()=>{
 localStorage.removeItem('manual:'+model.name);localStorage.removeItem('fastpair:'+sessionStorage.addr);localStorage.removeItem('detected:'+sessionStorage.addr);localStorage.removeItem('addr:'+model.name);localStorage.removeItem('variant:'+model.name);localStorage.removeItem('color:'+(model.altBase||model.base));localStorage.removeItem('last');home()})
 }).classList.add('alert')
}
function render(){
 for(const el of [gest,eq])if(el&&cards.contains(el))park.append(el);
 cards.replaceChildren();$('heading').textContent=tr(labels[view]);
 const parts=[['l',single?t('Headphones','Słuchawki'):'Left',model.leftImg]];
 if(!single&&$('test_case_rows')&&(modelSpecs.smartKnob||model.base==='B173'))parts.push(['case',model.base==='B173'?'Case button':'Smart dial',model.caseImg]);
 if($('test_dial_rows'))parts.push(['dial','Smart dial',model.caseImg]);
 if(!single)parts.push(['r','Right',model.rightImg]);
 const part=parts.find(a=>a[0]===side)||parts[0];
 const pic=view==='controls'?part[2]:model.duoImg;
 swapImage($('heroPic'),pic);
 $('heroTitle').textContent=view==='controls'?tr(part[1]):name;
 $('saved').hidden=view!=='home';
 q('.meters').replaceChildren();
 for(const key of (levels.s!==undefined||single?['s']:['l','c','r'])){
 const value=levels[key];const valid=value!=null&&value<=100;
 const label=key==='s'?'':key==='c'?t('C','Etui'):key==='r'?t('R','P'):'L';
 block(q('.meters'),'meter','<i><em style="width:'+(valid?value:0)+'%"></em></i>'+label+' '+(valid?value+'%':'—'));
 }
 homeThumb.classList.toggle('dot',!demo&&!!firmwareVersion);
 if(!demo&&!firmwareVersion&&!Object.keys(levels).length){block(cards,'surface',t('Connecting…','Łączenie…'));return}
 switch(view){
 case 'home':main();break;
 case 'settings':settings();break;
 case 'controls':{
 let row=block(cards,'parts');
 for(const [k,l,img] of parts)button(row,side===k?'on':'','<img src="'+img+'">'+tr(l),()=>goSide(k));
 cards.append(gest);localize(gest);break}
 case 'eq':cards.append(eq);localize(eq);window.dispatchEvent(new Event('resize'));break;
 case 'bass':{
 line(labels.bass,'bass',changeBass,'',isBass());
 const box=block(cards,'surface');const val=block(box,'');const range=document.createElement('input');range.type='range';range.min=1;range.max=usesThreeStageBass()?2:5;range.value=bass_enhance[1]||1;range.disabled=!isBass();
 range.className='bassRange';
 range.setAttribute('aria-label',labels.bass);
 range.oninput=()=>val.textContent=t('Level ','Poziom ')+range.value;range.oninput();range.onchange=()=>{setBassLevel(+range.value,true);sync()};box.append(range);break}
 case 'dual':line('Dual Connection','dual',()=>$('dual_connect_enable').click(),'',checked('dual_connect_enable'));
 if(checked('dual_connect_enable'))line(t('Manage devices','Zarządzaj urządzeniami'),'settings',openDualConnectManagerIfEnabled);break;
 case 'find':
 block(cards,'hint',t('Remove both earbuds before playing the loud search tone.','Wyjmij obie słuchawki z uszu przed włączeniem głośnego sygnału.'));
 for(const k of (single||model.base==='B181'?['c']:['l','r'])){
 const active=ringing(k),pic=k==='l'?model.leftImg:k==='r'?model.rightImg:model.duoImg;
 const row=line(k==='l'?'Left':k==='r'?'Right':name,null,()=>{
 if(ringing(k)){ringBuds(false,k==='l');setRingButtonState(keyFor(k),false);sync();return}
 const title=k==='l'?t('Ring left earbud?','Włączyć sygnał w lewej słuchawce?'):k==='r'?t('Ring right earbud?','Włączyć sygnał w prawej słuchawce?'):t('Play search tone?','Włączyć sygnał?');
 ask(title,t('The search tone is loud. Take your headphones off before playing it.','Sygnał jest głośny. Zdejmij słuchawki przed jego włączeniem.'),t('Play sound','Włącz sygnał'),[pic],()=>{
 if(view!=='find'||ringing(k))return;
 ringBuds(true,k==='l');setRingButtonState(keyFor(k),true)
 })
 },active?'STOP':t('Ring','Szukaj'));
 row.classList.toggle('alert',active);const img=new Image();img.src=pic;img.alt='';img.className='findArt';row.prepend(img)
 }break;
 case 'about':
 line('Model','about',null,name);line('Hardware variant',null,null,model.altBase||model.base);
 if(!demo)line('Bluetooth address',null,null,(sessionStorage.addr||'').toUpperCase().match(/../g)?.join(':'));
 line('Firmware version',null,null,firmwareVersion||'—');
 block(cards,'hint',t('Use Nothing X on your phone for firmware updates.','Aktualizacje oprogramowania są dostępne w Nothing X na telefonie.'));
 line('Ear Desk',null,null,'1.2 · ENSTERRR');break;
 }
}
function keyFor(k){return k==='c'&&!$('ring_button-c')?'l':k}
function ringing(k){return !!$('ring_button-'+keyFor(k))?.className.includes('ringing')}
function sync(){
 const signature=JSON.stringify([view,levels,firmwareVersion,modelSpecs?.ancLevel,typeof ANC_type==='undefined'?null:ANC_type,typeof ANC_strength==='undefined'?null:ANC_strength,currentSpatialAudioMode,hasBass()?bass_enhance:null,eqName(),[...document.querySelectorAll('input[type=checkbox]')].map(e=>[e.id,e.checked]),$('audio_codec_current_label')?.textContent,ringing('l'),ringing('r'),ringing('c')]);
 if(last!==signature){
 const previous=last&&motion()?[...cards.querySelectorAll('.toggle,.mode')].map(e=>e.classList.contains('on')):[];
 last=signature;render();
 cards.querySelectorAll('.toggle,.mode').forEach((el,i)=>{
 if(previous[i]===undefined||previous[i]===el.classList.contains('on'))return;
 if(el.classList.contains('toggle'))el.classList.add('changed');
 else enter(el.querySelector('i'),'scale(.87)',180)
 })
}
}
// Match the fill and detents to the thumb's actual travel.
function paintRange(el){
 const min=Number(el.min||0),max=Number(el.max||100);
 const ratio=(el.valueAsNumber-min)/(max-min||1);
 const vertical=el.closest('#advanced_eq_gain_row');
 const radius=vertical?11:el.classList.contains('bassRange')?15:13;
 el.style.setProperty('--fill','calc('+ratio*100+'% + '+(1-2*ratio)*radius+'px)');
 if(el.classList.contains('bassRange')){
  el.setAttribute('aria-valuetext',t('Level ','Poziom ')+el.value);
  const dots=[];
  for(let n=min;n<=max;n++){
   const x=(n-min)/(max-min);
   dots.push('radial-gradient(circle at calc('+100*x+'% + '+(1-2*x)*radius+'px) 50%, '+(n<el.valueAsNumber?'#666':'#999')+' 2px,transparent 2.6px)');
  }
  el.style.setProperty('--dots',dots.join(','));
 }
}
const slider='input[type=range]';
document.addEventListener('input',e=>{if(e.target.matches(slider))paintRange(e.target)},true);
new MutationObserver(records=>{
 for(const record of records)for(const node of record.addedNodes){
  if(node.nodeType!==1)continue;
  if(node.matches(slider))paintRange(node);
  else node.querySelectorAll(slider).forEach(paintRange);
 }
}).observe(document.body,{childList:true,subtree:true});
document.querySelectorAll(slider).forEach(paintRange);
if(gest)new MutationObserver(()=>localize(gest)).observe(gest,{childList:true,subtree:true});
sync();setInterval(sync,350);setInterval(()=>{if(!demo&&SPPsocket)sendBattery()},30000);
})();

