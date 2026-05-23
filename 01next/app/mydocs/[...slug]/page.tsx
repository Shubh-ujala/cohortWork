import React from 'react'
//@ts-ignore
const DynamicDocsPage1 = async ({ params }) => {
  const { slug } = await params;

//   console.log(slug);
  
  return (
    <div>
      DynamicDocsPage1 {slug?.join("/")}
    </div>
  )
}

export default DynamicDocsPage1
