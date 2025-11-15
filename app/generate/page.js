"use client"
import React, { use } from 'react'
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { useSearchParams } from 'next/navigation';

const Generate = () => {
  // const [link, setlink] = useState({link:"",linktree:""})
  // const [linktext, setlinktext] = useState("")
  const [links, setlinks] = useState([{ link: "", linktext: "" }])
  const [handle, sethandle] = useState(useSearchParams().get("handle") || "")
  const [pic, setpic] = useState("")
  const handlechange = (index, link, linktext) => {
    setlinks((initialLinks) => {
      return initialLinks.map((item, i) => {
        if (i === index) {
          return { link: link, linktext: linktext }
        }
        else {
          return item
        }
      })
    })
  }

  const addLink = () => {
    setlinks(prev => [...prev, { link: "", linktext: "" }]);
  };

  const submitLinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "link": links,
      "handle": handle,
      "pic": pic
    });
    console.log(raw);
    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions)
    const result = await r.json();
    if (result.success) {
  toast.success(result.message);
  sethandle("");
  setpic("");
  setlinks([{ link: "", linktext: "" }]);
} else {
  toast.error(result.message);
}

  }

  return (
    <div className='bg-gray-50 min-h-screen grid grid-cols-2'>
      <div className="col1 flex flex-col justify-center mt-[90px] items-center gap-7">
        <h1 className='text-black font-bold text-3xl'>Create your Bittree</h1>
        <div className='flex flex-col gap-7'>
          <div className='mx-4'>
            <h3 className='my-2 text-sm font-bold'>Step 1: Claim your handle</h3>
            <input value={handle || ""} onChange={e => { sethandle(e.target.value) }} className='p-2 rounded-2xl focus:outline-[#225ac0] bg-gray-100 font-semibold h-[40px]' type="text" placeholder='Choose a handle' />
          </div>
          <div className='mx-4'>
            <h3 className='my-2 text-sm font-bold flex gap-x-3'>Step 2: Add Links</h3>
            {links && links.map((item, index) => {
              return <div className='mx-4' key={index}>
                <input value={item.link || ""} onChange={e => { handlechange(index, e.target.value, item.linktext) }} className='p-2 mx-1 rounded-2xl focus:outline-[#225ac0] bg-gray-100 font-semibold h-[40px]' type="text" placeholder='Enter your Link' />
                <input value={item.linktext || ""} onChange={e => { handlechange(index, item.link, e.target.value) }} className='p-2 rounded-2xl focus:outline-[#225ac0] bg-gray-100 font-semibold h-[40px]' type="text" placeholder='Enter your Link' />
                <button onClick={() => addLink()} className='bg-[#780016] text-white font-semibold mx-2 h-7 rounded-4xl w-[100px]'>Add Link</button>
              </div>
            })}
          </div>
          <div className='mx-4'>
            <h3 className='my-2 text-sm font-bold'>Step 3: Add profile picture</h3>
            <input value={pic || ""} onChange={e => { setpic(e.target.value) }} className='p-2 rounded-2xl focus:outline-[#225ac0] bg-gray-100 font-semibold h-[40px]' type="text" placeholder='Enter your Link' />
            <ToastContainer />
          </div>
          <div className='flex justify-center items-center '>

            <button disabled={pic=="" || handle=="" || links[0].linktext ==""} onClick={submitLinks} className='disabled:bg-slate-400 bg-[#225ac0] justify-center  text-white font-semibold  mx-2 h-7 rounded-4xl w-[180px] '>Create your BitLink</button>
          </div>

        </div>
      </div>
      <div className="col2 w-full  bg-[#225ac0] h-screen "><img src="/treelink.webp" className='h-full  object-contain' alt="Generate new links" /></div>
    </div>
  )
}

export default Generate
