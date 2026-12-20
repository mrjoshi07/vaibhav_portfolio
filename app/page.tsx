"use client";
import {motion} from "framer-motion";
import {Github,GraduationCap,Award,Briefcase} from "lucide-react";
import Navbar from "@/components/Navbar";import Hero from "@/components/Hero";import Contact from "@/components/Contact";
import {Section,Icon,ChartArt} from "@/components/ui";
import {profile,skills,projects,experience,education,certs} from "@/lib/data";
export default function Home(){
return(<><Navbar/><main><Hero/>
<Section id="about" eyebrow="About" title="About Me"><div className="grid gap-8 md:grid-cols-3">
<div className="space-y-4 text-muted md:col-span-2">
<p>I'm a detail-oriented BCA graduate from Balbhim Arts, Science and Commerce College, Beed, with a CGPA of 8.05/10 and a strong interest in data analytics and business intelligence.</p>
<p>I have hands-on experience in data cleaning, validation, exploratory data analysis, reporting and dashboard development, using Python, SQL, Power BI and Excel to turn raw datasets into clear, visual insights.</p>
<p>Attention to detail and analytical thinking guide my work, and I'm comfortable collaborating with teams and working remotely.</p></div>
<div className="glass rounded-2xl p-6 text-sm"><p className="font-semibold">Quick facts</p>
<ul className="mt-3 space-y-2 text-muted"><li>📍 {profile.location}</li><li>🎓 BCA · CGPA 8.05/10</li><li>🛠 Python · SQL · Power BI · Excel</li></ul></div></div></Section>
<Section id="skills" eyebrow="Skills" title="Technical Skills"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
{skills.map(c=><div key={c.t} className="glass rounded-2xl p-5 transition hover:-translate-y-1">
<div className="mb-3 flex items-center gap-2 font-semibold text-accent"><Icon n={c.i}/>{c.t}</div>
<ul className="flex flex-wrap gap-2">{c.s.map(s=><li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{s}</li>)}</ul></div>)}</div></Section>
<Section id="projects" eyebrow="Work" title="Featured Projects"><div className="grid gap-6 md:grid-cols-2">
{projects.map(p=><motion.article key={p.t} whileHover={{y:-4}} className="glass flex flex-col overflow-hidden rounded-2xl">
<div className="h-36 border-b border-line bg-surface p-4"><ChartArt kind={p.kind}/></div>
<div className="flex flex-1 flex-col p-6"><h3 className="text-lg font-bold">{p.t}</h3><p className="mt-2 text-sm text-muted">{p.o}</p>
<p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">Key features</p>
<ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{p.f.map(x=><li key={x}>{x}</li>)}</ul>
<ul className="mt-4 flex flex-wrap gap-2">{p.tech.map(t=><li key={t} className="rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">{t}</li>)}</ul>
<a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5 self-start"><Github size={16}/> GitHub Profile</a></div></motion.article>)}</div></Section>
<Section id="experience" eyebrow="Experience" title="Professional Experience"><div className="relative border-l border-line pl-8">
<span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-accent"/><div className="glass rounded-2xl p-6">
<div className="flex items-center gap-2 text-accent"><Briefcase size={18}/><span className="text-sm">{experience.dur}</span></div>
<h3 className="mt-2 text-xl font-bold">{experience.role}</h3><p className="text-muted">{experience.co} · {experience.dep}</p>
<ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-muted">{experience.r.map(x=><li key={x}>{x}</li>)}</ul></div></div></Section>
<Section id="education" eyebrow="Education" title="Education"><div className="grid gap-5 md:grid-cols-2">
{education.map(e=><div key={e.d} className="glass rounded-2xl p-6"><GraduationCap className="text-accent"/><h3 className="mt-3 font-bold">{e.d}</h3>
<p className="text-sm text-muted">{e.s}</p><p className="mt-2 text-sm">{e.p}</p><p className="text-sm font-semibold text-accent">{e.g}</p></div>)}</div></Section>
<Section id="certifications" eyebrow="Credentials" title="Certifications"><div className="grid gap-5 sm:grid-cols-2">
{certs.map(c=><div key={c.n} className="glass flex gap-4 rounded-2xl p-5"><Award className="shrink-0 text-accent"/><div>
<h3 className="font-semibold">{c.n}</h3><p className="text-sm text-muted">{c.by}</p><p className="text-xs text-muted">{c.d}</p></div></div>)}</div></Section>
<Section id="contact" eyebrow="Contact" title="Contact Me"><Contact/></Section></main>
<footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} Vaibhav Joshi</footer></>);}
