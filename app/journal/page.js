import Link from "next/link";
import { PageShell, PhotoPlaceholder } from "../components";
import { journal } from "@/lib/content";
export const metadata={title:"Journal"};
export default function Journal(){
  return <PageShell><header className="page-hero"><div className="shell"><p className="eyebrow">Journal</p><h1 className="display display-lg">Notes on opportunity, institutions and possibility.</h1><p className="lede">Essays and reflections on African entrepreneurship, education, youth development and technology & society.</p></div></header>
  <section className="section"><div className="shell"><article style={{display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:55,marginBottom:80}}><PhotoPlaceholder label="Editorial image to come" height={500}/><div><p className="eyebrow">Featured · {journal[0].category}</p><h2 className="display display-md" style={{margin:"18px 0"}}>{journal[0].title}</h2><p className="lede" style={{fontSize:25}}>{journal[0].excerpt}</p><Link className="text-link" href={`/journal/${journal[0].slug}`}>Read essay</Link></div></article>
  <div className="two-grid">{journal.slice(1).map(post=><article className="journal-card" key={post.slug}><p className="eyebrow">{post.category}</p><h2 className="display">{post.title}</h2><p className="body-copy">{post.excerpt}</p><Link className="text-link" href={`/journal/${post.slug}`}>{post.date}</Link></article>)}</div>
  <p className="body-copy" style={{marginTop:70,borderTop:"1px solid var(--line)",paddingTop:25}}>Journal entries are currently editorial placeholders. A CMS-ready content model is planned for publishing and managing essays.</p>
  </div></section></PageShell>
}
