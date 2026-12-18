import { PageShell, PhotoPlaceholder } from "../components";

export const metadata={title:"About"};
export default function About(){
  return <PageShell>
    <header className="page-hero"><div className="shell"><p className="eyebrow">About</p><h1 className="display display-lg">A journey shaped by movement, ideas and people.</h1><p className="lede">Born in Rwanda, raised partly in Uganda and shaped by debate, engineering and institution-building.</p></div></header>
    <section className="section"><div className="shell split"><PhotoPlaceholder label="Personal photograph to come" height={620}/><div>
      <p className="eyebrow">The early chapters</p><h2 className="display display-md" style={{margin:"18px 0"}}>Across places, he learned to notice possibility.</h2>
      <p className="body-copy">Ismael Kaleeba was born on 1 November 2007 in Kanombe, Kigali, Rwanda. At age three, he moved to Uganda, where he completed his primary education. After the COVID-19 pandemic, he returned to Rwanda to continue his secondary education, attending College Saint André, Kagarama Secondary School and Nyamata High School.</p>
    </div></div></section>
    <section className="section" style={{background:"var(--paper)"}}><div className="shell"><div className="timeline">
      <div className="timeline-row"><time>DEBATE</time><div><h3>Finding a voice</h3><p className="body-copy">Ismael began his debate journey at College Saint André and was selected for the Rwanda national debate team through Idebate Rwanda. The experience sharpened his interest in critical thinking, communication and leadership.</p></div></div>
      <div className="timeline-row"><time>FIRST LEGO LEAGUE</time><div><h3>Learning through building</h3><p className="body-copy">During Senior Two, he joined FIRST LEGO League and represented his school as club president. His teams reached the national finals in Senior Two and again in Senior Three. Through the journey, he had the opportunity to meet His Excellency President Paul Kagame.</p></div></div>
      <div className="timeline-row"><time>ACADEMICS</time><div><h3>Discipline and ambition</h3><p className="body-copy">He scored 54/54 in his Senior Three national examinations and, according to his reported results, placed among the national top 50. He is currently pursuing A-level studies in Physics, Chemistry and Advanced Mathematics (PCM), with aspirations to study AI Engineering at Mohamed bin Zayed University of Artificial Intelligence (MBZUAI), class of 2031.</p></div></div>
      <div className="timeline-row"><time>INSTITUTIONS</time><div><h3>From ideas to ecosystems</h3><p className="body-copy">Ismael founded Silicon Valley of Africa in summer 2024, and subsequently founded Silicon Institute for the Futures. He serves as Board Chairman of the Institute, Chief Marketing Officer at Entelon AI, and leads the Street Bridge Foundation's street-oriented children's initiative.</p></div></div>
    </div></div></section>
    <section className="section"><div className="shell split"><h2 className="display display-md" style={{margin:0}}>Serious about the work. Human in the room.</h2><div><p className="lede">Ismael is sociable, enjoys humour, laughter, friendship and conversation.</p><p className="body-copy">The person behind the organisations is curious and relational: someone who values ideas, but also the people and moments that give those ideas meaning.</p></div></div></section>
    <section className="section-tight" style={{background:"var(--forest)",color:"var(--paper)"}}><div className="shell"><h2 className="display display-lg" style={{margin:0}}>Creating opportunities is my obsession.</h2></div></section>
  </PageShell>
}
