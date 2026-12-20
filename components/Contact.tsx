"use client";
import {useState,FormEvent} from "react";
import {Mail,Phone,MapPin,Github,Linkedin,Send} from "lucide-react";
import {profile} from "@/lib/data";
export default function Contact(){
const [st,setSt]=useState<"idle"|"sending"|"ok"|"err">("idle");const [msg,setMsg]=useState("");
async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setSt("sending");
const f=e.currentTarget;const body=Object.fromEntries(new FormData(f));
try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
const j=await r.json();if(j.ok){setSt("ok");f.reset()}else{setSt("err");setMsg(j.error||"Something went wrong. Please email directly.")}}
catch{setSt("err");setMsg("Network error. Please email directly.")}}
const row="flex items-center gap-3 text-muted hover:text-fg";
const inp="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm";
return(<div className="grid gap-10 md:grid-cols-2">
<div><p className="mb-6 text-xl font-semibold">Have a Data Challenge? <span className="grad-text">Let's Connect.</span></p>
<ul className="space-y-4">
<li><a className={row} href={`mailto:${profile.email}`}><Mail size={18}/>{profile.email}</a></li>
<li><a className={row} href={`tel:${profile.phone.replace(/-/g,"")}`}><Phone size={18}/>{profile.phone}</a></li>
<li className={row}><MapPin size={18}/>{profile.location}</li>
<li><a className={row} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18}/>LinkedIn</a></li>
<li><a className={row} href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18}/>GitHub</a></li></ul></div>
<form onSubmit={submit} className="glass space-y-4 rounded-2xl p-6">
<input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden/>
<label className="block text-sm">Name<input required name="name" className={inp+" mt-1"}/></label>
<label className="block text-sm">Email<input required type="email" name="email" className={inp+" mt-1"}/></label>
<label className="block text-sm">Subject<input name="subject" className={inp+" mt-1"}/></label>
<label className="block text-sm">Message<textarea required name="message" rows={5} className={inp+" mt-1"}/></label>
<button disabled={st==="sending"} className="btn btn-primary"><Send size={16}/>{st==="sending"?"Sending…":"Send Message"}</button>
<p role="status" className="text-sm">{st==="ok"&&"Thanks! Your message has been sent."}{st==="err"&&msg}</p></form></div>);}
