/** Re-encode the approved originals; never replace their composition or color. */
import sharp from 'sharp';
import {readdir,mkdir,stat} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
let before=0,after=0,count=0;
for(const section of ['section2','section3']){
 const directory=resolve(root,'public',section);
 const target=resolve(root,'public','responsive',section);
 await mkdir(target,{recursive:true});
 const names=section==='section2'?['releases-clean','marketing-clean','business-clean','opportunities-pass','next-clean','record-sleeve-vinyl','handled-stack']:['stack-unbound','band-blank','signal-timing','signal-content','signal-budget','optical-lens','action-slip'];
 for(const name of names){
  const source=resolve(directory,name+'.webp');
  before+=(await stat(source)).size;
  for(const width of [640,1024,1448]){
   const file=resolve(target,`${name}-${width}.webp`);
   await sharp(source).resize({width,withoutEnlargement:true}).webp({quality:92,alphaQuality:100,effort:3}).toFile(file);
   if(width===1024)after+=(await stat(file)).size;
   count++;
  }
 }
}
console.log(JSON.stringify({variants:count,originalBytes:before,bytesAt1024:after}));
