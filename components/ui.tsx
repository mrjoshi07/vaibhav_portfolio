"use client";
import {motion} from "framer-motion";
import * as Icons from "lucide-react";
import {ReactNode} from "react";
export const Icon=({n,size=20}:{n:string;size?:number})=>{const C=(Icons as any)[n]||Icons.Circle;return <C size={size} aria-hidden/>};
export function Section({id,title,eyebrow,children}:{id:string;title:string;eyebrow:string;children:ReactNode}){
return(<section id={id} className="mx-auto max-w-6xl px-5 py-20">
<motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-80px"}} transition={{duration:.5}}>
<p className="text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
<h2 className="mt-2 mb-10 text-3xl font-bold md:text-4xl">{title}</h2>{children}</motion.div></section>);}
export function ChartArt({kind}:{kind:string}){
const c="var(--accent)",d="var(--accent2)";
return(<svg viewBox="0 0 240 110" className="h-full w-full" role="img" aria-label={`Illustration: ${kind} chart style`}>
{kind==="bars"&&[10,26,18,40,32,60,48,78,64,90].map((h,i)=><rect key={i} x={10+i*22} y={100-h} width="14" height={h} rx="3" fill={i%2?c:d} opacity=".85"/>)}
{kind==="scatter"&&[[20,80],[45,70],[60,60],[85,62],[100,45],[130,40],[150,30],[175,25],[200,18],[120,70],[70,85],[190,50]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" fill={i%2?c:d} opacity=".85"/>)}
{kind==="line"&&<><polyline points="10,85 50,60 90,70 130,35 170,45 230,15" fill="none" stroke={c} strokeWidth="3" strokeLinecap="round"/><polyline points="10,95 50,85 90,88 130,70 170,75 230,55" fill="none" stroke={d} strokeWidth="3" strokeLinecap="round"/></>}
{kind==="db"&&[[20,15],[95,15],[170,15],[20,65],[95,65],[170,65]].map(([x,y],i)=><rect key={i} x={x} y={y} width="55" height="30" rx="6" fill="none" stroke={i%2?c:d} strokeWidth="2.5"/>)}
{kind==="db"&&<path d="M75 30h20M150 30h20M47 45v20M122 45v20M197 45v20" stroke="var(--muted)" strokeWidth="2"/>}
</svg>);}
