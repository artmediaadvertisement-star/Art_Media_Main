"use client";
import { useState } from "react";
import { ANALYTICS_CONSENT_EVENT, ANALYTICS_CONSENT_KEY } from "@/services/analyticsConsent";
export function CookieSettings(){const [message,setMessage]=useState("");function choose(value:string){try{localStorage.setItem(ANALYTICS_CONSENT_KEY,value);window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT));setMessage("Preference saved.");}catch{setMessage("Your browser could not save this preference.");}}return <div><div className="link-row"><button className="consent-switch" onClick={()=>choose("essential")}>Essential only</button><button className="consent-switch" onClick={()=>choose("accepted")}>Allow analytics</button></div><p role="status">{message}</p></div>}
