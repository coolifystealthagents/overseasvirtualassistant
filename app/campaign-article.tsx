import { Fragment } from 'react';
import { CTA, Footer, Header, JsonLd } from './components';
import { PostCover } from './lib/post-cover';
import campaignPosts from './campaign-guides.json';
type CampaignPost = (typeof campaignPosts)[number];
const site='https://overseasvirtualassistant.com';
const formatDate=(date:string)=>new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`));
const idFor=(heading:string)=>heading.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');

type InlinePart={type:'text'|'link'|'bold';value:string;url?:string};
function InlineText({text}:{text:string}){
  const parts:InlinePart[]=[]; const re=/\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g; let last=0; let m:RegExpExecArray|null;
  while((m=re.exec(text))){
    if(m.index>last)parts.push({type:'text',value:text.slice(last,m.index)});
    if(m[1]!==undefined)parts.push({type:'bold',value:m[1]});
    else parts.push({type:'link',value:m[2],url:m[3]});
    last=m.index+m[0].length;
  }
  if(last<text.length)parts.push({type:'text',value:text.slice(last)});
  return <>{parts.map((part,i)=>{ if(part.type==='link')return <a key={i} href={part.url} rel="noopener noreferrer">{part.value}</a>; if(part.type==='bold')return <strong key={i}>{part.value}</strong>; return <Fragment key={i}>{part.value}</Fragment>; })}</>;
}

const ownerBanners={
  top:{eyebrow:'Start here',title:'Need help choosing a firm?',text:'Tell us the task and the tools you use. We can help you shape one clear role.'},
  middle:{eyebrow:'Compare offers',title:'Want a second price to compare?',text:'Send us the queue you want to hand off. We can help you plan a short trial.'},
  bottom:{eyebrow:'Next step',title:'Ready to test one task?',text:'Start with one queue and one review rule. Keep the scope small until the work feels steady.'},
};

function OwnerBanner({kind}:{kind:'top'|'middle'|'bottom'}){
  const b=ownerBanners[kind];
  return <section className="owner-sheet-banner article-banner-shell ova-banner" data-article-banner data-owner-banner aria-label={b.eyebrow}>
    <div className="article-banner-panel ova-banner-panel">
      <div className="ova-banner-copy">
        <p className="ova-banner-eyebrow">{b.eyebrow}</p>
        <p className="ova-banner-title">{b.title}</p>
        <p className="ova-banner-text">{b.text}</p>
      </div>
      <a className="article-banner-cta owner-sheet-banner-button ova-banner-button" data-banner-cta href="/contact-us">Contact Us</a>
    </div>
  </section>;
}

function OwnerCampaignArticle({post}:{post:any}){
  const canonical=`${site}/blog/${post.slug}`;
  const toc=post.sections.flatMap((section:any)=>{const items=[{id:section.id||idFor(section.heading),text:section.heading,level:2}];for(const sub of section.subsections||[])items.push({id:sub.id,text:sub.title,level:3});return items;});
  const ctaAfterProfile=25;
  const hasProfileMiddle=post.sections.some((section:any)=>(section.subsections||[]).length>=ctaAfterProfile);
  const sectionWeight=(s:any)=>1+(s.paragraphs||[]).length+(s.table?1:0)+(s.subsections||[]).length+(s.list?1:0)+(s.afterList||[]).length;
  const totalWeight=post.sections.reduce((total:number,section:any)=>total+sectionWeight(section),0);
  let runningWeight=0; let fallbackMiddleIndex=-1;
  for(let i=0;i<post.sections.length;i++){ runningWeight+=sectionWeight(post.sections[i]); if(runningWeight>=totalWeight/2){ fallbackMiddleIndex=i; break; } }
  if(fallbackMiddleIndex>=post.sections.length-1)fallbackMiddleIndex=Math.max(0,post.sections.length-2);
  return <><Header/><main className="fleet-main ova-article-page"><article className="section ova-article-shell" data-owner-article>
    <JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:post.title,description:post.description,datePublished:post.published,dateModified:post.published,mainEntityOfPage:canonical,image:`${site}${post.image.src}`,citation:[post.source]}}/>
    <header className="ova-article-hero">
      <div className="ova-hero-copy">
        <p className="eyebrow">Blog · Comparison guide</p>
        <h1>{post.title}</h1>
        <p className="ova-hero-meta">Published <time dateTime={post.published}>{formatDate(post.published)}</time></p>
        <p className="ova-hero-lead">{post.description}</p>
      </div>
      <img src={post.image.src} alt={post.image.alt} className="ova-hero-image" width={1200} height={630}/>
    </header>
    <details className="ova-mobile-toc">
      <summary>On this page</summary>
      <nav aria-label="Table of contents">{toc.map((item:any)=><a key={item.id} className={item.level===3?'ova-toc-sub':''} href={`#${item.id}`}>{item.text}</a>)}</nav>
    </details>
    <div className="ova-article-layout">
      <div id="article-body" className="ova-article-body" data-article-body>
        <OwnerBanner kind="top"/>
        {post.sections.map((section:any,sectionIndex:number)=><section key={section.id} className="ova-section">
          <h2 id={section.id}>{section.heading}</h2>
          {(section.paragraphs||[]).map((paragraph:string,index:number)=><p key={index}><InlineText text={paragraph}/></p>)}
          {section.table?<div className="ova-table-wrap"><table>
            <thead><tr>{section.table.headers.map((header:string,index:number)=><th key={index} scope="col">{header}</th>)}</tr></thead>
            <tbody>{section.table.rows.map((row:string[],r:number)=><tr key={r}>{row.map((cell:string,c:number)=>c===0?<th key={c} scope="row">{cell}</th>:<td key={c}><InlineText text={cell}/></td>)}</tr>)}</tbody>
          </table></div>:null}
          {(section.subsections||[]).map((sub:any,index:number)=><Fragment key={sub.id}>
            <h3 id={sub.id}>{sub.url?<a href={sub.url} rel="noopener noreferrer">{sub.title}</a>:sub.title}</h3>
            {Array.isArray(sub.paragraphs)&&sub.paragraphs.length?sub.paragraphs.map((paragraph:string,pIndex:number)=><p key={pIndex}><InlineText text={paragraph}/></p>):sub.text?<p><InlineText text={sub.text}/></p>:null}
            {index+1===ctaAfterProfile?<OwnerBanner kind="middle"/>:null}
          </Fragment>)}
          {section.list?<ul className="ova-checklist">{section.list.map((item:string,index:number)=><li key={index}><InlineText text={item}/></li>)}</ul>:null}
          {(section.afterList||[]).map((paragraph:string,index:number)=><p key={index}><InlineText text={paragraph}/></p>)}
          {!hasProfileMiddle&&sectionIndex===fallbackMiddleIndex?<OwnerBanner kind="middle"/>:null}
        </section>)}
        <OwnerBanner kind="bottom"/>
      </div>
      <aside id="article-sidebar" className="ova-article-sidebar" aria-label="Article sidebar">
        <nav id="article-toc" className="ova-side-toc" aria-label="Table of contents">
          <p className="ova-side-eyebrow">On this page</p>
          {toc.map((item:any)=><a key={item.id} className={item.level===3?'ova-toc-sub':''} href={`#${item.id}`}>{item.text}</a>)}
        </nav>
        <div className="ova-side-cta-card">
          <p className="ova-side-eyebrow">Plan a role</p>
          <p className="ova-side-cta-title">Build a clearer work lane.</p>
          <p className="ova-side-cta-text">Share the role, tools, schedule, and approval needs.</p>
          <a className="ova-sidebar-cta owner-sheet-banner-button" href="/contact-us">Contact Us</a>
        </div>
      </aside>
    </div>
  </article><CTA/></main><Footer/></>;
}

export function CampaignArticle({post}:{post:CampaignPost}){
  if((post as any).layout==='owner-v2') return <OwnerCampaignArticle post={post as any}/>;
  const p:any=post;
  const canonical=`${site}/blog/${p.slug}`;
  return <><Header/><main id="main-content" className="fleet-main"><article className="section article-shell"><JsonLd data={{'@context':'https://schema.org','@type':'Article',headline:p.title,description:p.description,datePublished:p.published,dateModified:p.published,mainEntityOfPage:canonical,image:`${site}${p.image.src}`,citation:[p.source]}}/><p className="eyebrow">Philippines staffing guide · Published <time dateTime={p.published}>{formatDate(p.published)}</time></p><details className="oct22-mobile-toc"><summary>On this page</summary><nav>{p.sections.map((section:any)=><a key={idFor(section.heading)} href={`#${idFor(section.heading)}`}>{section.heading}</a>)}</nav></details><h1>{p.title}</h1><p className="lead">{p.description}</p><PostCover slug={p.slug} hero className="article-image" fallback={p.image}/><div className="oct22-layout"><div className="oct22-body">{p.introduction.map((paragraph:string,index:number)=><p key={index}>{paragraph}</p>)}{p.sections.map((section:any)=><section key={section.heading}><h2 id={idFor(section.heading)}>{section.heading}</h2>{section.paragraphs.map((paragraph:string,index:number)=><p key={index}>{paragraph}</p>)}</section>)}<section><h2 id="questions">Questions and operating boundary</h2>{p.faqs.map((faq:any)=><div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</section><aside className="fleet-card"><h2>Related guides</h2>{p.relatedSlugs.map((slug:string)=>{const related=campaignPosts.find(item=>item.slug===slug);return related?<p key={slug}><a href={`/blog/${slug}`}>{related.title}</a></p>:<p key={slug}><a href={`/blog/${slug}`}>Related guide</a></p>})}</aside><section><h2 id="source">Source</h2><p><a href={p.source}>{new URL(p.source).hostname.replace(/^www\./,'')}</a> provides authoritative background and does not endorse this service.</p></section></div><aside className="oct22-side" aria-label="Article sidebar"><nav aria-label="Table of contents"><p className="eyebrow">On this page</p>{p.sections.map((section:any)=><a key={idFor(section.heading)} href={`#${idFor(section.heading)}`}>{section.heading}</a>)}<a href="#questions">Questions and operating boundary</a><a href="#source">Source</a></nav></aside></div><p><a href="/services">Explore services</a> · <a href="/blog">Browse guides</a> · <a href="/contact-us">Plan a controlled lane</a></p></article><CTA/></main><Footer/></>;
}
