

const SingleStudent = async ({params}:{params: {slug:string[]}}) => {
    const {slug} = await params
    
  return (
    <div>
        <h2 className="text-center mt-20 text-xl">{slug[0]}</h2>
    </div>
  )
}

export default SingleStudent