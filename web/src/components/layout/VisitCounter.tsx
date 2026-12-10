"use client";
import {usePathname} from "next/navigation";import {useEffect,useRef} from "react";import {getApiConfig} from "@/services/apiClient";
import { ANALYTICS_CONSENT_EVENT, hasAnalyticsConsent } from "@/services/analyticsConsent";
export function VisitCounter(){const path=usePathname();const counted=useRef("");useEffect(()=>{counted.current="";function count(){const api=getApiConfig().baseUrl;if(!hasAnalyticsConsent()||!api||counted.current===path)return;counted.current=path;void fetch(api+"/api/views",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path}),keepalive:true}).catch(()=>{});}count();window.addEventListener(ANALYTICS_CONSENT_EVENT,count);return ()=>window.removeEventListener(ANALYTICS_CONSENT_EVENT,count);},[path]);return null;}
