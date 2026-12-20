"use client";
import {useEffect,useState} from "react";
import {Menu,X,Sun,Moon} from "lucide-react";
const links=["About","Skills","Projects","Experience","Education","Certifications","Contact"];
export default function Navbar(){
const [open,setOpen]=useState(false);const [dark,setDark]=useState(true);
useEffect(()=>{setDark(document.documentElement.dataset.theme!=="light")},[]);
const toggle=()=>{const t=dark?"light":"dark";document.documentElement.dataset.theme=t;try{localStorage.setItem("theme",t)}catch{}setDark(!dark)};
return(<header className="glass fixed inset-x-0 top-0 z-50"><nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
<a href="#top" className="font-bold">VJ<span className="grad-text">.</span></a>
<ul className="hidden gap-6 text-sm text-muted md:flex">{links.map(l=><li key={l}><a className="hover:text-fg" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>
<div className="flex items-center gap-2">
<button onClick={toggle} aria-label="Toggle theme" className="rounded-lg border border-line p-2">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
<button className="rounded-lg border border-line p-2 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={18}/>:<Menu size={18}/>}</button></div></nav>
{open&&<ul className="glass border-t px-5 py-3 md:hidden">{links.map(l=><li key={l}><a onClick={()=>setOpen(false)} className="block py-2" href={`#${l.toLowerCase()}`}>{l}</a></li>)}</ul>}
</header>);}
