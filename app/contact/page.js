"use client";

import { useState } from "react";
import { PageShell } from "../components";

export default function Contact(){
  const [status,setStatus]=useState("");
  function submit(e){
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    if(!data.get("name")||!data.get("email")||!data.get("message")){setStatus("Please complete the required fields.");return;}
    if(data.get("website")){setStatus("Submission could not be completed.");return;}
    if(String(data.get("message")).trim().length<20){setStatus("Please add a little more detail to your inquiry.");return;}
    setStatus("Thank you. The form passed validation, but it is not connected to a delivery service yet. No inquiry has been transmitted.");
    e.currentTarget.reset();
  }
  return <PageShell><header className="page-hero"><div className="shell"><p className="eyebrow">Contact</p><h1 className="display display-lg">Let's make possibility practical.</h1><p className="lede">For institutional partnerships, speaking invitations, entrepreneurship collaborations, youth development initiatives, media inquiries and general correspondence.</p></div></header>
  <section className="section"><div className="shell split"><div><p className="eyebrow">Correspondence</p><p className="lede">Tell me what you are building, convening or trying to make possible.</p><p className="body-copy">An official contact address and social profiles can be added once supplied. No addresses or profiles have been invented.</p></div>
  <form className="contact-form" onSubmit={submit}>
    <div className="honney" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex="-1" autoComplete="off"/></div>
    <div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" required/></div>
    <div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required/></div>
    <div className="field"><label htmlFor="interest">Nature of inquiry</label><select id="interest" name="interest"><option>Institutional partnership</option><option>Speaking invitation</option><option>Entrepreneurship collaboration</option><option>Youth development initiative</option><option>Media inquiry</option><option>General correspondence</option></select></div>
    <div className="field"><label htmlFor="message">Message *</label><textarea id="message" name="message" required/></div>
    <p className="body-copy" style={{fontSize:13}}>A delivery service and verified contact address are not yet configured. Submitting validates your entry and does not send or store it.</p>
    <button className="submit" type="submit">Validate inquiry</button>{status&&<p role="status" className="body-copy">{status}</p>}
  </form></div></section></PageShell>
}
