import {cache} from "react";import {notFound} from "next/navigation";
import {PageFrame} from "@/components/layout/PageFrame";import {ArticleBody} from "@/components/home/ArticleBody";
import {publicData,type BlogPost} from "@/services/publicContent";
const read=cache(async(slug:string)=>{const r=await publicData<{blog:BlogPost}>("/api/blogs/"+encodeURIComponent(slug));if(!r)notFound();return r.blog;});
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const p=await read((await params).slug);return {title:p.seoTitle||p.title,description:p.seoDescription||p.excerpt,alternates:{canonical:"/blog/"+p.slug}};}
export default async function Article({params}:Props){const post=await read((await params).slug);return <PageFrame title={post.title} intro={post.excerpt} parent={{label:"Blog",href:"/blog"}}><ArticleBody post={post}/></PageFrame>}
