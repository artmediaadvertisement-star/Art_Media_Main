import "server-only";
import type {BlogPost} from "../../../shared/types";
export type {BlogPost};
export interface Opening {id:string;title:string;department:string;location:string;type:string;description:string;postedAt:string}
export function publicApiOrigin():string{
 return (process.env.NEXT_PUBLIC_API_BASE_URL||process.env.API_BASE_URL||(process.env.NODE_ENV==="development"?"http://localhost:4000":"")).replace(/\/$/,"");
}
export async function publicData<T>(path:string, options?:{revalidate?:number}):Promise<T|null>{
 const base=process.env.API_BASE_URL||process.env.NEXT_PUBLIC_API_BASE_URL||(process.env.NODE_ENV==="development"?"http://localhost:4000":"");
 if(!base)return null;
 try{
  const fetchInit:RequestInit & {next?:{revalidate:number}} = options?.revalidate
   ? {next:{revalidate:options.revalidate},signal:AbortSignal.timeout(10000)}
   : {cache:"no-store",signal:AbortSignal.timeout(6500)};
  const response=await fetch(base.replace(/\/$/,"")+path,fetchInit);
  if(response.status===404)return null;
  if(!response.ok)return null;
  return response.json() as Promise<T>;
 }catch{
  return null;
 }
}
