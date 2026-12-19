import { notFound } from "next/navigation";
import { PageShell, PhotoPlaceholder } from "../../components";
import { ventures } from "@/lib/content";

export function generateStaticParams(){return ventures.map(v=>({slug:v.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const v=ventures.find(x=>x.slug===slug);return {title:v?v.name:"Not found"}}
export default async function Venture({params}){
  const {slug}=await params;
  const v=ventures.find(x=>x.slug===slug); if(!v)return notFound();
  const images={
    "silicon-valley-of-africa":"/silicon-valley-of-africa.png",
    "silicon-institute-for-the-futures":"/silicon-institute-for-the-futures.png",
    "street-bridge-foundation":"/street-bridge-foundation.png"
  };
  const photograph=images[v.slug]
    ?<figure style={{margin:0,height:600,overflow:"hidden",background:"#dedbd1"}}><img src={images[v.slug]} alt={`${v.name} community photograph`} style={{width:"100%",height:"100%",objectFit:"cover"}} /></figure>
    :<PhotoPlaceholder label={`${v.name} — authentic photograph to come`} height={600}/>;
  return <PageShell><header className="page-hero"><div className="shell"><p className="eyebrow">{v.role}</p><h1 className="display display-lg">{v.name}</h1><p className="lede">{v.summary}</p></div></header>
  <section className="section"><div className="shell split">{photograph}<div><p className="eyebrow">Mission & origin</p><p className="lede">{v.description}</p><p className="body-copy">{v.origin}</p></div></div></section>
  <section className="section" style={{background:"var(--paper)"}}><div className="shell"><p className="eyebrow">Institutional narrative</p><div className="venture-detail-grid">
    <div><h2>Why it exists</h2><p>{v.problem}</p></div>
    <div><h2>Ismael's role</h2><p>{v.role}{v.year?` · ${v.year}`:""}</p></div>
    <div><h2>Programs & work</h2><p>{v.programmes}</p><p>{v.work}</p></div>
    <div><h2>Impact</h2><p>{v.impact}</p></div>
  </div></div></section>
  <section className="section-tight"><div className="shell split"><h2 className="display display-md" style={{margin:0}}>Official platform</h2><p className="body-copy">An official link will be added when supplied. No organisational platform has been invented.</p></div></section>
  </PageShell>
}
