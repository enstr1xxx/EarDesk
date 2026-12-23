// Generic vector illustrations for the standalone distribution. Run with node art.cjs.
const fs=require('node:fs');
process.chdir(__dirname+'/app/ui');
const colors={black:'#393c42',white:'#eceaea',grey:'#858584',blue:'#6592c6',orange:'#f86225',yellow:'#ffd128',pink:'#f4baca',green:'#98a187',silver:'#ccc'};
function save(file,content,c='#43474e'){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="520" height="410" viewBox="0 0 520 410"><defs><linearGradient id="shell" x1="0" x2="0.9" y1="0" y2="1"><stop stop-color="#f8f8fb"/><stop offset=".26" stop-color="'+c+'"/><stop offset=".73" stop-color="'+c+'"/><stop offset="1" stop-color="#131317"/></linearGradient><radialGradient id="shine" cx=".2" cy=".2" r=".92"><stop stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".33"/></radialGradient></defs><g stroke-linecap="round" stroke-linejoin="round">'+content+'</g></svg>';
 fs.writeFileSync('assets/'+file,svg);
}
const shell='fill="url(#shell)" stroke="#85858c" stroke-width="2"';
const pod='<g transform="rotate(-12)"><rect x="-43" y="-120" width="86" height="280" rx="43" '+shell+'/><circle cx="-38" cy="-70" r="77" '+shell+'/><circle cx="-38" cy="-70" r="76" fill="url(#shine)"/><circle cx="-38" cy="-70" r="52" stroke="#fff" stroke-opacity=".28" fill="#141617"/><path d="M-65 -70v6m13-19v24m14-36v50m14-34v18m13-14v6" stroke="#eee" stroke-width="6"/><path d="M-9 135h18" stroke="#1b1b1c" stroke-width="6"/></g>';
const phones='<path d="M105 266V182a155 143 0 0 1 310 0v84" fill="none" stroke="url(#shell)" stroke-width="42"/>'+[125,395].map(x=>'<g transform="translate('+x+' 264)"><rect x="-65" y="-99" width="130" height="198" rx="60" '+shell+'/><rect x="-50" y="-79" width="100" height="158" rx="49" fill="#121315"/><path d="M-23 -7v14M-8 -30v60M8 -19v38M23 -11v22" stroke="#ccc" stroke-width="7"/></g>').join('');
const box='<rect x="94" y="74" width="332" height="262" rx="96" '+shell+'/><path d="M95 185h330" stroke="#141414" stroke-width="5"/><rect x="245" y="231" width="30" height="6" rx="3" fill="white"/>';
const ids=new Set(fs.readFileSync('js/control.js','utf8').replaceAll(".webp",".svg").match(/b\d+_\w+_\w+\.svg/g));
for(const file of ids){
 const [id,color,part]=file.split('_');
 const mono=['b170','b164','b175','b186','b192','b198'].includes(id);
 const pair=part==='duo.svg';
 const bud=(x,right)=>'<g transform="translate('+x+' 205) scale('+(right?-1:1)+' 1)">'+pod+'</g>';
 save(file,part==='case.svg'?box:mono?phones:pair?bud(155,false)+bud(365,true):bud(260,part==='right.svg'),colors[color]);
}
for(const [file,path] of Object.entries({anc_off_icon:'M180 125l160 160',anc_on_icon:'M185 280a106 106 0 1 1 150 0',anc_transparent_icon:'M190 200h1m68 0h1m68 0h1',arrow_right:'M215 104l102 101-102 101',back:'M305 104L203 205l102 101',ear_bass_enhance_off:'M160 205h200',ear_bass_enhance_on:'M160 205h200M260 105v200','left-arrow-svgrepo-com':'M305 104L203 205l102 101',loading:'M175 205h1m83 0h1m83 0h1'}))save(file+'.svg','<path stroke="white" fill="none" stroke-width="32" d="'+path+'"/>');
console.log(ids.size+' device illustrations');
