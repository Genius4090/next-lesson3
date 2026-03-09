"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ReactNode } from "react"




const Layout = ({ children }: { children: ReactNode }) => {
  const path = usePathname()
  const router = useRouter()
  
  return (
    <div>
        <div className="flex  items-center justify-center gap-4">
        <button onClick={()=> router.back()} className="bg-white border-2 text-black p-2 rounded px-4 font-semibold text-sm cursor-pointer">Go back</button>
      <div className="bg-black text-white my-4 w-[400px] p-2  rounded flex items-center justify-center gap-4">
        <Link href="/teachers/main" className={path === "/teachers/main" ? "text-[#80FF00]" : "text-white"}>Main Teachers</Link>
        <Link href="/teachers/support" className={path === "/teachers/support" ? "text-[#80FF00]" : "text-white"}>Support Teachers</Link>
      </div>
        </div>
      <div className="containers flex items-center justify-center">{children}</div>
    </div>
  )
}

export default Layout