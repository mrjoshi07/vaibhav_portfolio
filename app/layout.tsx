import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"Vaibhav Joshi | Data Analyst",description:"Portfolio of Vaibhav Joshi, a Pune-based Data Analyst skilled in Python, SQL, Power BI and Excel.",
keywords:["Data Analyst","Python","SQL","Power BI","Excel","Pune"],authors:[{name:"Vaibhav Joshi"}],
openGraph:{title:"Vaibhav Joshi | Data Analyst",description:"Turning Raw Data Into Meaningful Insights.",type:"website"},icons:{icon:"/icon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){
return(<html lang="en" data-theme="dark" suppressHydrationWarning><head>
<script dangerouslySetInnerHTML={{__html:`try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`}}/>
</head><body>{children}</body></html>);}
