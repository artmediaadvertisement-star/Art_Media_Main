"use client";
import {useState} from "react";
import {IntakeForm} from "./IntakeForm";
export function Booking({links}:{links:{title:string;url:string}[]}){
 const [open,setOpen]=useState("");return <section id="book"><h2>Meet the planning team</h2>{links.length?<><p>Choose a meeting type to see times in your timezone. Cal.com handles booking, calendar invitations and changes.</p><div className="link-row">{links.map(l=><button className="primary" key={l.url} onClick={()=>setOpen(l.url)}>{l.title}</button>)}</div>{open&&<><iframe title="Cal.com booking calendar" src={open} style={{width:"100%",height:720,border:0}}/><a href={open}>Open booking on Cal.com</a></>}</>:<><p>Send a preferred time in India Standard Time. Our team will confirm availability by email.</p><IntakeForm mode="meeting"/></>}</section>;
}
