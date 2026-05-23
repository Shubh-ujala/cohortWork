import React from 'react'

const page = async (
    {params} : {params:Promise<{id:string}>}
) => {
//    const data = await params
//   console.log(data)
  const {id} = await params
  return (
    <div>
      this is dynamic page {id}
    </div>
  )
}

export default page
