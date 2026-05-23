import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ContactPage = () => {
  return (
    <div>
      this is the contact page
      <Image
        src={'/image.svg'}
        width={200}
        height={200}
        alt='this is the image'
      />
      <Link href={'/about'}>back to about</Link>
    </div>
  )
}

export default ContactPage
