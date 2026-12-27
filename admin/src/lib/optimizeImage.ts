export async function optimize(file:File):Promise<{dataUrl:string;thumbnailDataUrl:string}>{
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25*1024*1024||!file.size)throw Error('Use JPG, PNG or WebP up to 25 MB.');
 const bitmap=await createImageBitmap(file);
 try{
  if(bitmap.width*bitmap.height>60_000_000)throw Error('Image dimensions are too large.');
  const canvas=document.createElement('canvas');
  const scale=Math.min(1,2560/Math.max(bitmap.width,bitmap.height));
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image conversion unavailable.');
  ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
  const thumb=document.createElement('canvas');const ratio=Math.min(1,400/Math.max(bitmap.width,bitmap.height));thumb.width=Math.max(1,Math.round(bitmap.width*ratio));thumb.height=Math.max(1,Math.round(bitmap.height*ratio));thumb.getContext('2d')!.drawImage(bitmap,0,0,thumb.width,thumb.height);const thumbnailDataUrl=thumb.toDataURL('image/webp',.78);
  // Preserve small, already-optimized WebPs without unnecessary recompression.
  if(file.type==='image/webp'&&file.size<700*1024&&scale===1)return {thumbnailDataUrl,dataUrl:await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(file);})};
  let quality=.88,blob:Blob|null=null;
  do{blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/webp',quality));quality-=.08;}while(blob&&blob.size>700*1024&&quality>=.64);
  if(!blob||blob.type!=='image/webp'||blob.size>3*1024*1024)throw Error('Could not optimize image. Try a smaller file.');
  return {thumbnailDataUrl,dataUrl:await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob!);})};
 }finally{bitmap.close();}
}
