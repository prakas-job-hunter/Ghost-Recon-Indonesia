import {readFileSync,writeFileSync, mkdirSync,copyFileSync,existsSync,statSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {createRequire} from 'node:module';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8'),require=createRequire(import.meta.url);
const html=read('index.html'),code=html.split('// GAME_START')[1].split('// GAME_END')[0];
const section=(a,b)=>code.split(a)[1].split(b)[0];
const core=code.slice(0,code.indexOf('// End of domain rules'));
const sim=new Script(core+';({travelAllowed,collision,segment,supply,reloadClip,consumeFuel,objectives,reward})').runInNewContext();
let mag=sim.supply()[0];mag.mag=3;mag.reserve=18;sim.reloadClip(mag,30);assert.equal(mag.mag,21);assert.equal(mag.reserve,0);
assert(sim.travelAllowed(2,4,0,false));assert(!sim.travelAllowed(2,3,0,false));
assert(!sim.travelAllowed(0,6,1,false));assert(!sim.travelAllowed(0,6,0,true));
assert(sim.reward(2,false,0)>sim.reward(2,true,0));assert.equal(sim.consumeFuel({fuel:1,speed:12,hp:5},60,2),0);
const walls=[{x:2,z:0,h:3,d:1,w:2}];assert(sim.collision(1,0,.3,walls));
assert.equal(sim.segment({x:0,z:0},{x:10,z:0},walls),1);
assert.equal(sim.segment({x:0,z:0},{x:10,z:0},walls,4),10);
assert(sim.objectives.length>=7&&sim.objectives.every(r=>r.length===6&&r.slice(2).every(Boolean)));
assert(!/github_pat_|vcp_[a-z0-9]{20}|BEGIN PRIVATE KEY/i.test(html));
assert(html.length<700000&&html.includes('data:image/webp;base64,UklGR'));
const registry=JSON.parse(html.split('<script id="licenses" type="application/json">')[1].split('</script>')[0]);
for(let kind of ['model','art','audio','renderer','font']){
 const entries=registry.filter(r=>r.kind===kind);
 assert(entries.length&&entries.every(r=>r.author&&r.source&&r.license),kind+' license missing')
}
assert(!/\.(ogg|mp3|wav|aac|m4a|webm)\b/i.test(code),'Register any new recorded audio before publishing.');
console.log('Passed gameplay rules, localization, license, credentials and size checks.');
if(process.argv.includes('--test'))process.exit(0);
const out='public',write=(p,s)=>{mkdirSync(dirname(join(out,p)),{recursive:true});writeFileSync(join(out,p),s)};
const three=dirname(require.resolve('three'));
for(const file of ['three.module.min.js','three.core.min.js'])write('three/'+file,read(join(three,file)));
for(const file of ['objects/Reflector.js','geometries/RoundedBoxGeometry.js','utils/BufferGeometryUtils.js'])write('three/addons/'+file,read(join(three,'../examples/jsm',file)));
write('three/LICENSE.txt',read(join(three,'../LICENSE')));
for(const [family,w,name] of [['barlow-condensed',800,'title'],['ibm-plex-mono',500,'mono']]){
 const folder=dirname(require.resolve('@fontsource/'+family+'/package.json'));
 copyFileSync(join(folder,'files',family+'-latin-'+w+'-normal.woff2'),out+'/'+name+'.woff2');
 write(name+'-LICENSE.txt',read(join(folder,'LICENSE')))
}
write('licenses.json',JSON.stringify(registry,null,2));
write('index.html',html);write('play/index.html',html);
write('ASSET_LICENSES.md','# Garis Senyap • Episode 00\n\n'+registry.map(o=>'## '+o.kind+' • '+o.author+'\n\n'+o.source+' — '+o.license).join('\n\n'));
assert(existsSync('public/play/index.html')&&statSync('public/three/three.core.min.js').size>100000);
console.log('Static site created in public/');
