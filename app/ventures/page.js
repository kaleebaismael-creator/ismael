import Link from "next/link";
import { PageShell, PhotoPlaceholder } from "../components";
import { ventures } from "@/lib/content";
export const metadata={title:"Ventures"};
export default function Ventures(){
  const images={
    "silicon-valley-of-africa":"/silicon-valley-of-africa.png",
    "silicon-institute-for-the-futures":"/silicon-institute-for-the-futures.png",
    "street-bridge-foundation":"/street-bridge-foundation.png"
  };
  const photograph=(v)=>images[v.slug]
    ?<figure style={{margin:0,height:460,overflow:"hidden",background:"#dedbd1"}}><img src={images[v.slug]} alt={`${v.name} community photograph`} style={{width:"100%",height:"100%",objectFit:"cover"}} /></figure>
    :<PhotoPlaceholder label={`${v.name} — photograph to come`} height={460}/>;
  return <PageShell>
    <header className="page-hero"><div className="shell"><p className="eyebrow">Ventures & institutions</p><h1 className="display display-lg">Building institutions, not simply projects.</h1><p className="lede">Organisations are one way to organise people, resources and ideas around a lasting question: who gets access, and how can pathways become visible?</p></div></header>
    <section className="section"><div className="shell">
      {ventures.map((v,i)=><article key={v.slug} style={{display:"grid",gridTemplateColumns:i%2?"1fr 1.15fr":"1.15fr 1fr",gap:55,padding:"65px 0",borderTop:"1px solid var(--line)"}}>
        {i%2===0?photograph(v):<div><p className="eyebrow">{v.role}</p><h2 className="display display-md" style={{margin:"18px 0"}}>{v.name}</h2><p className="lede" style={{fontSize:25}}>{v.summary}</p><Link className="text-link" href={`/ventures/${v.slug}`}>View institution</Link></div>}
        {i%2===0?<div><p className="eyebrow">{v.role}</p><h2 className="display display-md" style={{margin:"18px 0"}}>{v.name}</h2><p className="lede" style={{fontSize:25}}>{v.summary}</p><Link className="text-link" href={`/ventures/${v.slug}`}>View institution</Link></div>:photograph(v)}
      </article>)}
    </div></section>
  </PageShell>
}
