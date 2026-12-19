import { notFound } from "next/navigation";
import { PageShell } from "../../components";
import { journal } from "@/lib/content";
export function generateStaticParams(){return journal.map(p=>({slug:p.slug}))}
export default async function Article({params}){const {slug}=await params;const p=journal.find(x=>x.slug===slug);if(!p)return notFound();return <PageShell><article><header className="page-hero"><div className="shell"><p className="eyebrow">{p.category}</p><h1 className="display display-lg">{p.title}</h1><p className="lede">{p.excerpt}</p></div></header><section className="section"><div className="shell" style={{maxWidth:760}}><p className="lede">This article is awaiting its full, authored text.</p><p className="body-copy">No essay should be invented here. The title and editorial direction are placeholders for content to be supplied and managed through the planned CMS.</p></div></section></article></PageShell>}
