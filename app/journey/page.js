import { PageShell } from "../components";
export const metadata={title:"Leadership & Journey"};
export default function Journey(){
  const rows=[
    ["College Saint André","Debate","Began a debate journey that developed critical thinking, communication and leadership."],
    ["Idebate Rwanda","National debate","Selected for the Rwanda national debate team."],
    ["Senior Two","FIRST LEGO League","Joined FLL and represented the school as club president; reached the national finals."],
    ["Senior Three","FIRST LEGO League","Reached the national finals again and had the opportunity to meet His Excellency President Paul Kagame."],
    ["Senior Three examinations","Academic milestone","Scored 54/54 and, according to reported results, placed among the national top 50."],
    ["A-level studies","Current chapter","Pursuing Physics, Chemistry and Advanced Mathematics (PCM)."],
    ["Summer 2024","Entrepreneurship","Founded Silicon Valley of Africa."],
    ["Subsequently","Institutional leadership","Founded Silicon Institute for the Futures and serves as its Board Chairman."],
    ["Current","Regional engagement","Supports youth initiatives across Rwanda, Uganda, Burundi and South Sudan; leads Street Bridge Foundation initiative and serves as CMO at Entelon AI."]
  ];
  return <PageShell><header className="page-hero"><div className="shell"><p className="eyebrow">Leadership & journey</p><h1 className="display display-lg">A life of learning, building and bringing people together.</h1><p className="lede">Not a conventional résumé, but a chronological account of intellectual formation and institutional responsibility.</p></div></header>
  <section className="section"><div className="shell"><div className="timeline">{rows.map(([year,type,text])=><div className="timeline-row" key={year}><time>{year}</time><div><p className="eyebrow">{type}</p><h3>{text}</h3></div></div>)}</div></div></section>
  </PageShell>
}
