import Link from 'next/link'
import React from 'react'

function page() {
  return (
   <>
   <h1>Home page </h1>
   <Link href="/dashboard">dashborad</Link>
    </>
  )
}

export default page
