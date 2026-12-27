import {postJson} from "./apiClient";
import type {ContactInquiryPayload,ContactInquiryResponse} from "@/types/site";
export async function submitCampaignInquiry(payload:ContactInquiryPayload,requestId:string):Promise<ContactInquiryResponse>{
 const result=await postJson<ContactInquiryPayload & {requestId:string},{referenceId:string}>("/api/contact",{...payload,requestId});
 if(!result.referenceId)throw new Error("No confirmation was received. Please retry your inquiry.");
 return {ok:true,mode:"api",referenceId:result.referenceId,message:"The Art Media Pvt Ltd planning team has received your inquiry."};
}
