"use client"
import { studentList } from "@/data/data"
import { addDebt, removeDebt } from "@/store/DebtSlicer"

import Link from "next/link"
import { useDispatch, useSelector } from "react-redux"

interface StudentType {
  id: number
  fullName: string
  age: number
  inDebt: boolean
}


const Students = () => {

  const {debtCount,debtedStudents} = useSelector((state:any)=> state.debt)
  const dispatch = useDispatch()

  
  return (
    <div className="containers flex items-center flex-col justify-center py-10 gap-4">
      <div className="flex justify-between w-full px-15">
      <h3 className="font-semibold text-xl">Students Lists:</h3>
      <button className="bg-black text-white py-1 px-2 rounded">inDebt: <span className="text-purple-500">{debtCount}</span></button>
      </div>
    <div className="flex flex-wrap justify-center gap-4">
    {studentList.map(item => <div key={item.id}  className="bg-black relative text-white px-14 rounded-xl py-4 flex flex-col items-start gap-2">
      <p>#{item.id}</p>
      <h2>{item.fullName}</h2>
      <h3>{item.age}</h3>
      <Link className="absolute top-1 right-1 border bg-yellow-300 text-black text-sm p-1 rounded text-center" href={`/students/${item.fullName}`}>More</Link>
      <p className={`cursor-pointer py-1 px-4 rounded ${item.inDebt ? "bg-red-500" : "bg-green-500"}`}>{item.inDebt ? "in debt" : "free"}</p>
      <button className="bg-white text-black px-4 py-1 rounded my-2 cursor-pointer" onClick={()=> dispatch(addDebt(item))}>Add to DebtList</button>
      </div>)}
    </div>
    <div className="mt-10 bg-black w-full flex items-center flex-col gap-4 py-4 min-h-[200px]">
  <h4 className="text-white text-lg">Debted Students:</h4>
  <ul className="flex flex-col gap-4">
    {debtedStudents.map((item:StudentType) => (
    <li key={item.id} className="flex justify-between items-center gap-5">
        <p className="text-white" key={item.id}>{item.fullName}</p>
        <button onClick={()=> dispatch(removeDebt(item.id))} className="text-white bg-red-500 p-1 rounded text-sm cursor-pointer">remove</button>
    </li>
    ))}
  </ul>
</div>
    
    </div>
  )
}

export default Students