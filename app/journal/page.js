import Link from "next/link";
import { PageShell, PhotoPlaceholder } from "../components";
import { journal } from "@/lib/content";
export const metadata={title:"Journal"};
export default function Journal(){
  return <PageShell><header className="page-hero"><div className="shell"><p className="eyebrow">Journal</p><h1 className="display display-lg">Notes on opportunity, institutions and possibility.</h1><p className="lede">Essays and reflections on African entrepreneurship, education, youth development and technology & society.</p></div></header>
  <section className="section"><div className="shell"><p className="eyebrow" style={{marginBottom:28}}>Publication status</p><p className="body-copy" style={{maxWidth:720,borderBottom:"1px solid var(--line)",paddingBottom:35}}>The entries below are clearly marked as unpublished editorial concepts—not published articles—until full, authored text, cover images and publication dates are supplied.</p>
  <div style={{marginTop:55}}>{journal.map(post=><article className="journal-card" key={post.slug}><div style={{display:"grid",gridTemplateColumns:"160px 1fr",gap:30}}><p className="eyebrow">Unpublished · {post.category}</p><div><h2 className="display">{post.title}</h2><p className="body-copy">{post.excerpt}</p><span className="text-link">Concept — full article pending</span></div></div></article>)}</div>
  <p className="body-copy" style={{marginTop:70,borderTop:"1px solid var(--line)",paddingTop:25}}>The publication system is structured for real articles, categories, cover images and dates; no placeholder should be presented as published work.</p>
  </div></section></PageShell>
}
