import Link from "next/link";
import { PageShell } from "./components";
import { ventures } from "@/lib/content";

export default function Home() {
  return <PageShell>
    <section className="shell home-hero" style={{display:"grid",gridTemplateColumns:"58% 42%",minHeight:690,paddingTop:70,gap:35}}>
      <div style={{alignSelf:"center",paddingRight:20}}>
        <p className="eyebrow">Kigali, Rwanda · Working across Africa</p>
        <h1 className="display display-xl" style={{margin:"28px 0"}}>Creating opportunities is my obsession.</h1>
        <p className="lede" style={{maxWidth:650}}>I build ecosystems, champion access and bring people together to create opportunities for those who have yet to find an open door.</p>
        <p style={{maxWidth:570,lineHeight:1.7,color:"#555850"}}>Ismael Kaleeba is an African entrepreneur and ecosystem builder working across entrepreneurship, youth empowerment, education and emerging technologies.</p>
        <div style={{display:"flex",gap:35,marginTop:38}}>
          <Link className="text-link" href="/ventures">Explore my work</Link>
          <Link className="text-link" href="/about">Get to know me</Link>
        </div>
      </div>
      <figure style={{margin:0,height:620,overflow:"hidden",background:"#dedbd1"}}>
        <img
          src="/ismael-portrait.png"
          alt="Ismael Kaleeba standing in a suit"
          style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 18%"}}
        />
      </figure>
    </section>
    <section className="section" style={{background:"var(--paper)"}}>
      <div className="shell split">
        <p className="eyebrow">An ecosystem view</p>
        <div><h2 className="display display-lg" style={{margin:"0 0 32px"}}>Beyond building companies, I believe in building ecosystems.</h2><p className="lede">Meaningful change happens when people have access to resources, relationships, knowledge and opportunities.</p><p className="body-copy">My work spans entrepreneurship, youth empowerment, education, social impact and emerging technologies—with institution-building and access at the centre.</p></div>
      </div>
    </section>
    <section className="section">
      <div className="shell">
        <p className="eyebrow">Selected institutions</p>
        <h2 className="display display-md" style={{margin:"18px 0 55px"}}>Building across people, ideas and purpose.</h2>
        {ventures.map((v,i)=>{
          const images={ "silicon-valley-of-africa":"/silicon-valley-of-africa.png","silicon-institute-for-the-futures":"/silicon-institute-for-the-futures.png","street-bridge-foundation":"/street-bridge-foundation.png" };
          return <article className="venture-row" key={v.slug}>
            <div className="venture-index"><span className="eyebrow">0{i+1} · {v.role}</span>{images[v.slug]&&<img src={images[v.slug]} alt="" />}</div>
            <div><h2 className="display" style={{fontSize:52}}>{v.name}</h2><p className="lede" style={{fontSize:24}}>{v.summary}</p><Link className="text-link" href={`/ventures/${v.slug}`}>Read the story</Link></div>
          </article>
        })}
      </div>
    </section>
    <section className="section" style={{background:"var(--forest)",color:"var(--paper)"}}>
      <div className="shell split">
        <h2 className="display display-lg" style={{margin:0}}>Opportunity should not depend on where you begin.</h2>
        <div style={{display:"grid",gap:38}}>
          <div className="impact-note"><div className="display" style={{fontSize:76}}>500+</div><p><strong>Students reached.</strong> Silicon Valley of Africa has supported young computer science aspirants through mentorship and access to resources.</p></div>
          <div className="impact-note"><div className="display" style={{fontSize:76}}>700+</div><p><strong>Children supported.</strong> Street Bridge Foundation's street-oriented initiative places dignity and human development at the centre.</p></div>
          <p className="lede">Youth initiatives supported in Rwanda, Uganda, Burundi and South Sudan. The numbers describe reach; the purpose is access and possibility.</p>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="shell">
        <p className="eyebrow">A personal philosophy</p>
        <blockquote className="quote" style={{maxWidth:930}}>“I am interested in what becomes possible when people, resources and ideas meet.”</blockquote>
        <p className="body-copy" style={{maxWidth:650,marginLeft:"22%"}}>I believe in connecting people, creating access and building institutions that empower others. The aim is not simply to launch, but to leave stronger systems and broader pathways behind.</p>
      </div>
    </section>
    <section className="section-tight" style={{borderTop:"1px solid var(--line)"}}>
      <div className="shell split"><h2 className="display display-md" style={{margin:0}}>Let's build what makes opportunity possible.</h2><div><p className="lede">I am interested in collaborations, conversations, partnerships and ideas.</p><Link className="text-link" href="/contact">Start a conversation</Link></div></div>
    </section>
  </PageShell>;
}
