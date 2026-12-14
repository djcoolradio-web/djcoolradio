import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { gallery } from '../app/gallery-data.mjs';
const root='public/djcoolradio';
await mkdir(root+'/gallery',{recursive:true});
for (const [source,ext,suffix] of [['gallery31.webp','webp','-thumb'],['gallery31-popup-480.jpg','jpg','']]) {
 const input=root+'/'+source;
 const {width,height}=await sharp(input).metadata();
 if (!width || !height || width%8 || height%4) throw new Error('Unexpected gallery grid dimensions: '+source);
 const w=width/8,h=height/4;
 for (const {index,slug} of gallery) {
  const tile=sharp(input).extract({left:(index%8)*w,top:Math.floor(index/8)*h,width:w,height:h});
  if(ext==='webp') await tile.webp({lossless:true}).toFile(root+'/gallery/'+slug+suffix+'.'+ext);
  else await tile.jpeg({quality:95,chromaSubsampling:'4:4:4'}).toFile(root+'/gallery/'+slug+'.'+ext);
 }
}
console.log('Generated '+gallery.length+' individual gallery photographs and thumbnails');
