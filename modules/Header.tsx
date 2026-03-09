"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const Header = () => {
  const path = usePathname()
  const [active,setActive] = useState(path)
  return (
    <div>
        <ul className="bg-black  p-4 flex items-center justify-center gap-4 text-lg ">
            <Link onClick={()=> setActive("/")} className={`${active == "/" ? "text-amber-300" : "text-white"}`} href={"/"}>Home</Link>
            <Link onClick={()=> setActive("/teachers")} className={`${active == "/teachers" ? "text-amber-300" : "text-white"}`} href={"/teachers"}>Teachers</Link>
            <Link onClick={()=> setActive("/students")} className={`${active == "/students" ? "text-amber-300" : "text-white"}`} href={"/students"}>Students</Link>
        </ul>
    </div>
  )
}

export default Header