import type {BlogPost} from "@/services/publicContent";
function safeUrl(value:string){return /^(https?:\/\/|\/(?!\/))/.test(value)?value:undefined;}
function textOnly(html:string){return html.replace(/<br\s*\/?>|<\/p>/gi,"\n").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'");}
export function ArticleBody({post}:{post:BlogPost}){return <article className="rich-article"><p className="article-meta">{post.category} · {post.authorName} · {post.readingTimeMin} min read</p>{post.coverImageUrl&&safeUrl(post.coverImageUrl)&&<figure><img src={post.coverImageUrl} alt={post.coverCaption||post.title}/><figcaption>{post.coverCaption}</figcaption></figure>}
{post.blocks.map((b,i)=>{switch(b.type){case "heading":return b.level===3?<h3 key={i}>{b.text}</h3>:<h2 key={i}>{b.text}</h2>;
case "paragraph":return <p key={i} style={{whiteSpace:"pre-line"}}>{textOnly(b.html||"")}</p>;
case "quote":return <blockquote key={i}>{b.text}<footer>{b.attribution}</footer></blockquote>;
case "image":case "gallery":return <div key={i} className="content-grid">{(b.type==="image"?[b]:b.images).filter(im=>safeUrl(im.url)).map((im,n)=><figure key={n}><img src={im.url} alt={im.alt}/><figcaption>{im.caption}</figcaption></figure>)}</div>;
case "callout":return <aside key={i} className="content-card"><strong>{b.metric} {b.title}</strong><p>{b.description}</p></aside>;
case "cta":return <section key={i}><h2>{b.heading}</h2><p>{b.subtext}</p>{safeUrl(b.buttonHref)&&<a className="action-link" href={b.buttonHref}>{b.buttonLabel}</a>}</section>;
default:return null;}})}</article>}
