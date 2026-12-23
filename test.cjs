// Run with Node.js 20+ from the source directory. No radio access.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
process.chdir(__dirname+'/app/ui');
const box=vm.createContext({window:{location:{search:''}},console:{log(){},warn(){},error(){}},URLSearchParams,performance,setTimeout,clearTimeout,localStorage:{setItem(){}}});
const run=code=>vm.runInContext(code,box);
for(const file of ['control','nothing_connected','bluetooth_socket'])run(fs.readFileSync('js/'+file+'.js','utf8'));
const models=run('FASTPAIR_MODELS'),pages=new Set();
for(const [sku,m] of Object.entries(models)){
 box.switchViewFromModelID(m,sku);
 const file=box.window.location.href.slice(1);pages.add(file);assert(fs.existsSync(file),file);
 for(const [key,path] of Object.entries(m))if(key.endsWith('Img')&&path){
  assert.match(path,/\.webp$/);
  const bytes=fs.readFileSync('js/'+path);
  assert.equal(bytes.toString('ascii',0,4),'RIFF',path);
  assert.equal(bytes.toString('ascii',8,12),'WEBP',path);
  assert.equal(bytes.readUInt32LE(4)+8,bytes.length,path);
 }
}
assert.equal(pages.size,21);
run('var frames=[];writeFrame=f=>frames.push(f)');
for(const base of ['B172','B171']){
 run("modelBase='"+base+"'");
 for(const [fn,cmd,payload] of [['sendBattery()',0xc007,[]],['setANC_BT(4)',0xf00f,[1,1,0]],['setANC_BT(2)',0xf00f,[1,7,0]],['setANC_BT(1)',0xf00f,[1,5,0]],['set_enhanced_bass(1,2)',0xf051,[1,4]],['ringBuds(1,true)',0xf002,[2,1]],['ringBuds(0,false)',0xf002,[3,0]],['setLatency(1)',0xf040,[1,0]]]){
 run(fn);const f=run('frames.shift()');assert(f);assert.equal(f[3]+256*f[4],cmd);assert.deepEqual([...f.slice(8,-2)],payload);
 assert.equal(box.crc16(f.slice(0,-2)),f.at(-2)+256*f.at(-1));box.onSetAck(cmd&32767,f[7]);
 }
}
let count=0;const assembler=box.createFrameReassembler(()=>count++);
const data=Uint8Array.from([85,96,1,7,64,7,0,1,3,2,80,3,70,4,60,0,0]);const crc=box.crc16(data.slice(0,-2));data.set([crc&255,crc>>8],data.length-2);
assembler.push(data.slice(0,6));assembler.push(Uint8Array.from([...data.slice(6),...data]));assert.equal(count,2);
console.log('OK: 21 pages, '+Object.keys(models).length+' variants, 16 outgoing frames, fragmented and combined replies.');

