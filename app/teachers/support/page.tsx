import { teacherList } from "@/data/data"
import Link from "next/link"

const SupportTeacher = () => {
  
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 py-8">
  {teacherList.filter(item => item.type == "support").map(item => <Link href={`/teachers/${item.id}`} className="bg-black text-white px-8 py-4 rounded-md" key={item.id}>
    <p>#{item.id}</p>
   <h2>{item.fullName}</h2>
   <h4>Teacher type: {item.type}</h4>
  </Link>)}
    </div>
  )
}

export default SupportTeacher