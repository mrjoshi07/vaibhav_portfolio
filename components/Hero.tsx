"use client";
import {motion} from "framer-motion";
import {Download,Github,Linkedin,Mail,ArrowRight} from "lucide-react";
import {profile} from "@/lib/data";
export default function Hero(){
return(<section id="top" className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-36 md:grid-cols-2">
<div className="pointer-events-none absolute -top-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full opacity-20 blur-3xl" style={{background:"linear-gradient(90deg,var(--accent2),var(--accent))"}}/>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="relative">
<h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">VAIBHAV JOSHI</h1>
<p className="mt-3 text-sm font-semibold tracking-widest text-accent">DATA ANALYST | PYTHON | SQL | POWER BI | EXCEL</p>
<p className="mt-6 text-2xl font-bold leading-snug md:text-3xl"><span className="grad-text">Turning Data Into Decisions.</span> Transforming Insights Into Impact.</p>
<p className="mt-4 max-w-xl text-muted">I work with data to uncover patterns, solve analytical problems, and create meaningful visual insights that support better business decisions.</p>
<div className="mt-8 flex flex-wrap gap-3">
<a href="#projects" className="btn btn-primary">View My Projects <ArrowRight size={16}/></a>
<a href={profile.resume} download className="btn btn-ghost"><Download size={16}/> Download Resume</a>
<a href="#contact" className="btn btn-ghost"><Mail size={16}/> Contact Me</a></div>
<div className="mt-6 flex gap-4 text-muted">
<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fg"><Linkedin/></a>
<a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fg"><Github/></a></div>
</motion.div>
<motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.15}} className="glass relative rounded-2xl p-5" aria-hidden>
<div className="mb-4 flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-line"/><i className="h-2.5 w-2.5 rounded-full bg-line"/><i className="h-2.5 w-2.5 rounded-full bg-line"/></div>
<div className="mb-4 grid grid-cols-3 gap-3">{["Clean","Analyze","Visualize"].map(k=><div key={k} className="rounded-xl border border-line p-3 text-xs text-muted">{k}<div className="mt-2 h-1.5 rounded bg-gradient-to-r from-accent2 to-accent"/></div>)}</div>
<svg viewBox="0 0 300 130" className="w-full"><g fill="var(--accent2)">{[30,55,40,80,65,100,85].map((h,i)=><rect key={i} x={12+i*40} y={120-h} width="24" height={h} rx="4" opacity={.5+i*.07}/>)}</g>
<polyline points="24,70 64,55 104,62 144,35 184,45 224,20 264,28" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round"/></svg>
<motion.span animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:4}} className="glass absolute -right-3 -top-3 rounded-lg px-3 py-1.5 text-xs font-semibold">Python · SQL</motion.span>
<motion.span animate={{y:[0,8,0]}} transition={{repeat:Infinity,duration:5}} className="glass absolute -bottom-3 -left-3 rounded-lg px-3 py-1.5 text-xs font-semibold">Power BI</motion.span>
</motion.div></section>);}
