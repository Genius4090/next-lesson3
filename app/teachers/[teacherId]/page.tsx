import { teacherList } from "@/data/data";

const SingleTeacher = async ({params}:{params:{teacherId:string}}) => {
  const {teacherId} = await params
  const singleTeacher = teacherList.find(item => item.id == Number(teacherId)) 
  
  return (
    <div className="bg-black text-white rounded p-4 w-[400px] mt-4 flex flex-col gap-4">
   <h2>#Fullname: {singleTeacher?.fullName}</h2>
   <h3>#Age: {singleTeacher?.age}</h3>
    <p>#TeacherId: {singleTeacher?.id}</p>
    <p>#TeacherType: {singleTeacher?.type}</p>
    </div>
  )
}

export default SingleTeacher