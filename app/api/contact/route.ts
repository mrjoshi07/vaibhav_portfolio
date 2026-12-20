import {NextResponse} from "next/server";
export async function POST(req:Request){
const b=await req.json().catch(()=>null);
if(!b||!b.name||!b.email||!b.message||!/^\S+@\S+\.\S+$/.test(b.email))return NextResponse.json({ok:false,error:"Please fill all required fields."},{status:400});
if(b.website)return NextResponse.json({ok:true});
const key=process.env.WEB3FORMS_ACCESS_KEY;
if(!key)return NextResponse.json({ok:false,error:"Contact service is not configured."},{status:500});
const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
body:JSON.stringify({access_key:key,name:String(b.name).slice(0,100),email:b.email,subject:String(b.subject||"Portfolio enquiry").slice(0,150),message:String(b.message).slice(0,3000)})});
const j=await r.json().catch(()=>({success:false}));
return NextResponse.json({ok:!!j.success},{status:j.success?200:502});}
