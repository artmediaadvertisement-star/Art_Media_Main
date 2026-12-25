import fs from 'node:fs';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const ts=require('./api/node_modules/typescript');
const load=(path,names)=>{
 const src=ts.createSourceFile(path,fs.readFileSync(path,'utf8'),ts.ScriptTarget.Latest,true);
 const statements=src.statements.filter(s=>ts.isVariableStatement(s)?s.declarationList.declarations.some(d=>names.includes(d.name.getText(src))):ts.isFunctionDeclaration(s)&&names.includes(s.name?.text)).map(s=>s.getText(src).replace(/^export /,'')).join('\n');
 return new Function(ts.transpileModule(statements,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText+'\nreturn {'+names.join(',')+'};')();
};
const project=load('web/src/app/projects/page.tsx',['PROJECT_CATEGORIES','classifyProject','isTransitMedia','TRANSIT_MEDIA_PHOTOS']);
const sections=[];const seed=new Map();
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function section(group,key,label,category,service=''){const id=group+':'+key;sections.push({id,group,label,category,service});return id;}
function add(s,p,cover=false){
 const src=p.imageSrc??p.src; if(!src?.startsWith('/media/')||!src.endsWith('.webp')){console.warn('Skipping non-WebP',src);return;}
 const file='web/public'+src;if(!fs.existsSync(file)){console.warn('Missing local asset',src);return;}
 const bytes=fs.readFileSync(file); const hash=crypto.createHash('sha256').update(bytes).digest('hex');
 const row=seed.get(hash)??{id:'legacy-'+hash.slice(0,16),hash,sourcePath:src,title:(p.title??p.caption??p.alt).slice(0,150),imageAlt:(p.imageAlt??p.alt??p.title).slice(0,300),summary:(p.summary??p.caption??'').slice(0,600),category:p.category??sections.find(x=>x.id===s).category,categoryLabel:p.categoryLabel??sections.find(x=>x.id===s).label,industry:p.industry??'',services:p.services??[],awardYear:p.year??'',awardLabel:p.awardLabel??'',placements:[]};
 if(!row.placements.some(x=>x.section===s))row.placements.push({section:s,cover});seed.set(hash,row);
}
section('outdoor-media','static','Static Billboards','roadside','outdoor-media');section('outdoor-media','digital','Digital Billboards','digital','outdoor-media');
for(const [group,name,cat] of [['transit-media','transitCategories','transit'],['indoor-media','indoorCategories','indoor'],['digital-marketing','digitalCategories','digital']]){
 for(const c of load('web/src/app/services/'+group+'/page.tsx',[name])[name]){
 const s=section(group,c.id,c.title,cat,group);
 for(const p of c.photos)add(s,{...p,services:[group]},p.imageSrc===c.coverSrc);
 }
}
const events=section('events-entertainment','showcases','Events & Brand Showcases','events','events-entertainment');
for(let i=1;i<=19;i++){const n=String(i).padStart(2,'0');add(events,{src:'/media/events-gallery/event-'+n+'.webp',alt:'Art Media live event and brand showcase moment '+i,caption:'Live Event & Brand Showcase',services:['events-entertainment']},i===2);}
const ex=load('web/src/app/services/exhibitions-conferences/page.tsx',['exhibitionPhotos','conferencePhotos']);
for(const [key,label,photos] of [['exhibitions','Exhibitions',ex.exhibitionPhotos],['conferences','Conferences',ex.conferencePhotos]]){
 const s=section('exhibitions-conferences',key,label,'events','exhibitions-conferences');photos.forEach((p,i)=>add(s,{...p,services:['exhibitions-conferences']},i===1));
}
for(const c of project.PROJECT_CATEGORIES)section('projects',slug(c.name),c.name,'roadside');
for(const p of project.TRANSIT_MEDIA_PHOTOS)add('projects:transit-media',p);
for(const p of load('web/src/data/home.ts',['mediaFormats']).mediaFormats){
 const photo={...p,industry:''};add('projects:'+slug(project.classifyProject(photo)),photo);if(project.isTransitMedia(photo))add('projects:transit-media',photo);
}
const awards=load('web/src/components/awards/AwardsGalleryClient.tsx',['INDUSTRY_ORDER','trophyAwards']);
for(const g of awards.INDUSTRY_ORDER){const s=section('awards',slug(g),g,'events');for(const p of awards.trophyAwards.filter(x=>x.industry===g))add(s,{...p,imageAlt:p.title,awardLabel:p.category,category:'events',categoryLabel:p.category});}
fs.writeFileSync('api/src/galleryConfig.ts','// Shared gallery catalogue; consumed by API, admin and website.\nexport const gallerySections = '+JSON.stringify(sections,null,2)+';\nexport const galleryGroups: Record<string,string> = '+JSON.stringify({'outdoor-media':'Outdoor Media','transit-media':'Transit Media','indoor-media':'Indoor Media','digital-marketing':'Digital Marketing','events-entertainment':'Events & Entertainment','exhibitions-conferences':'Exhibitions & Conferences',projects:'Projects',awards:'Awards & Recognition'},null,2)+';\n');
fs.writeFileSync('api/src/gallerySeed.ts','// Existing public gallery assets: generated from repository, content hash verified.\nexport const gallerySeed = '+JSON.stringify([...seed.values()],null,2)+';\n');
const src=ts.createSourceFile('projects.tsx',fs.readFileSync('web/src/app/projects/page.tsx','utf8'),ts.ScriptTarget.Latest,true);
const funcs=src.statements.filter(s=>ts.isFunctionDeclaration(s)&&['classifyProject','isTransitMedia'].includes(s.name?.text)).map(s=>s.getText(src)).join('\n');
fs.writeFileSync('api/src/galleryClassification.ts','type PortfolioPhoto={id:string;title:string;summary:string;industry:string;category:string;services?:string[]};\ntype ProjectCategoryName=string;\n'+funcs+'\nexport {classifyProject,isTransitMedia};\n');
console.log(sections.length,'sections',seed.size,'unique seed assets');
