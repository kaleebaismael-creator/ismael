import { notFound } from "next/navigation";
import { PageShell, PhotoPlaceholder } from "../../components";
import { ventures } from "@/lib/content";

export function generateStaticParams(){return ventures.map(v=>({slug:v.slug}))}
export function generateMetadata({params}){const v=ventures.find(x=>x.slug===params.slug);return {title:v?v.name:"Not found"}}
export default function Venture({params}){
  const v=ventures.find(x=>x.slug===params.slug); if(!v)return notFound();
  const images={
    "silicon-valley-of-africa":"/silicon-valley-of-africa.png",
    "silicon-institute-for-the-futures":"/silicon-institute-for-the-futures.png",
    "street-bridge-foundation":"/street-bridge-foundation.png"
  };
  const photograph=images[v.slug]
    ?<figure style={{margin:0,height:600,overflow:"hidden",background:"#dedbd1"}}><img src={images[v.slug]} alt={`${v.name} community photograph`} style={{width:"100%",height:"100%",objectFit:"cover"}} /></figure>
    :<PhotoPlaceholder label={`${v.name} — authentic photograph to come`} height={600}/>;
  return <PageShell><header className="page-hero"><div className="shell"><p className="eyebrow">{v.role}</p><h1 className="display display-lg">{v.name}</h1><p className="lede">{v.summary}</p></div></header>
  <section className="section"><div className="shell split">{photograph}<div><p className="eyebrow">Why it exists</p><p className="lede">{v.description}</p><h3 className="display" style={{fontSize:40,marginBottom:12}}>The problem</h3><p className="body-copy">{v.problem}</p></div></div></section>
  <section className="section" style={{background:"var(--paper)"}}><div className="shell three-grid"><div><p className="eyebrow">Mission</p><p className="body-copy">{v.summary}</p></div><div><p className="eyebrow">Ismael's role</p><p className="body-copy">{v.role}{v.year?` · ${v.year}`:""}</p></div><div><p className="eyebrow">Official platform</p><p className="body-copy">An official link should be added when available.</p></div></div></section>
  </PageShell>
}
