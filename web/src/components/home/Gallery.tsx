"use client";
import { ManagedImg } from "@/components/media/ManagedMedia";
import {useRef,useState} from "react";
type Photo={imageSrc:string;imageAlt:string;title:string};
export function Gallery({photos,initial=0}:{photos:Photo[];initial?:number}){
 const dialog=useRef<HTMLDialogElement>(null);const [index,setIndex]=useState(initial);const touch=useRef(0);const photo=photos[index];
 const move=(by:number)=>setIndex(n=>(n+by+photos.length)%photos.length);
 return <><button className="primary" onClick={()=>dialog.current?.showModal()}>View gallery</button><dialog className="lightbox" ref={dialog} aria-label="Placement gallery" onKeyDown={e=>{if(e.key==="ArrowRight")move(1);if(e.key==="ArrowLeft")move(-1);}} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>55)move(dx>0?-1:1)}}>
 <ManagedImg src={photo.imageSrc} alt={photo.imageAlt}/><div className="link-row"><button onClick={()=>move(-1)}>Previous</button><p aria-live="polite">{photo.title} — {index+1}/{photos.length}</p><button onClick={()=>move(1)}>Next</button><button onClick={()=>dialog.current?.close()}>Close</button></div></dialog></>;
}
