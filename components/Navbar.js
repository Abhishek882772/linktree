"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname();
    const showNavbar=["/","/generate"].includes(pathname);
    return (<>{ showNavbar && <nav className='bg-white w-[80vw] h-[70px]  top-10 left-[10vw] rounded-4xl fixed' >
            <div className="logo h-[60px] rounded-3xl flex items-center justify-between mx-auto">
                <div className='flex gap-7 mx-6 items-center justify-center'>
                    <Link href={"/"}><img className='h-6' src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg" alt=""></img></Link>
                    <div className='text-gray-900 text-[14px] font-bold'>Products</div>
                    <div className='text-gray-900 text-[14px] font-bold'>Templates</div>
                    <div className='text-gray-900 text-[14px] font-bold'>Marketplace</div>
                    <div className='text-gray-900 text-[14px] font-bold'>Learn</div>
                    <div className='text-gray-900 text-[14px] font-bold'>Pricing</div>
                </div>
                <div className='flex gap-6 relative right-2 top-1'>
                    <button className='bg-gray-100 rounded-xl text-black h-14 w-[90px] font-bold'>Log in</button>
                    <button className='bg-gray-800 rounded-4xl text-white h-14 w-[140px] font-medium'>Sign up free</button>
                </div>
            </div>
        </nav>
         }</>
    )
}

export default Navbar
