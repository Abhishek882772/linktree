"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router=useRouter();
  const createTree=()=>{
    router.push(`/generate?handle=${text}`)
  }
  const [text, settext] = useState("")
  return (
    <main>
      <section className="bg-[#d2e823] min-h-screen grid grid-cols-2 ">
        <div className="flex flex-col items-center text-center gap-3 ml-[7vw] justify-center">
          <p className="text-[#254f1a] font-extrabold text-7xl">
            A link in bio built for you.
          </p>
          <p  className="text-[#254f1a] font-medium text-lg">
            Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
            </p>
            <div className="flex gap-6 ">
              <input value={text} onChange={(e)=>settext(e.target.value)} placeholder="Enter your handle" type="text" className="focus:outline-white bg-white h-[55px] text-sm font-bold p-1 rounded-xl w-[240px] "/>
              <button onClick={()=>createTree()} className="bg-[#254f1a] text-white w-[200px] rounded-4xl font-bold">Get started for Free</button>
            </div>
        </div>
        <div className="flex flex-col items-center text-center gap-3 ml-[7vw] justify-center">
          <img src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/68b80693934ab0ccd4bf7482_home-section-4.avif" alt="Analyze your audience and keep them engaged"></img>
       </div>
      </section>
      <section className="bg-[#780016] min-h-screen ">
        
      </section>
    </main>
  );
}
