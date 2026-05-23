import Link from 'next/link'
import React from 'react'

const Aboutpage = () => {
  return (
    <div>
      <h2>About page</h2>
      <Link href={'/contact'}>Go to contact</Link>
    </div>
  )
}

export default Aboutpage
