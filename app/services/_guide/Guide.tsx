import {Header,Footer} from "../../components";
import type { Metadata } from "next";
import records from "./pages.json";
type Entry={title:string;description:string;url:string;hero:string;html:string};
export const serviceRecords:Record<string,Entry>=records;
export function serviceMeta(page:Entry):Metadata{return {title:{absolute:page.title+" | "+new URL(page.url).hostname.replace(/^www\./,"")},description:page.description,alternates:{canonical:page.url},openGraph:{title:page.title,description:page.description,url:page.url,images:[new URL(page.hero,page.url).href]}}}
function responsiveGuideImages(html: string) {
  return html.replace(/<img\b[^>]*src="(\/service-photos\/[^"]+?)\.webp"[^>]*>/g, (tag, path) => {
    const hero = tag.includes('fetchpriority="high"');
    const sizes = hero ? '(max-width: 880px) calc(100vw - 40px), 45vw' : '(max-width: 880px) calc(100vw - 40px), 30vw';
    return tag.replace(`src="${path}.webp"`, `src="${path}-896.webp" srcset="${path}-480.webp 480w, ${path}-896.webp 896w, ${path}.webp 1344w" sizes="${sizes}" decoding="async"`);
  });
}
export function ServiceGuide({page}:{page:Entry}){return <><link rel="stylesheet" href="/service-media/guide17.css?v=33d095855dcf"/><Header/><main id="main-content" className="vc-ledger" dangerouslySetInnerHTML={{__html:responsiveGuideImages(page.html)}}/><Footer/></>;}
