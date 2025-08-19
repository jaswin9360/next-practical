import Link from 'next/link'
import React from 'react'

function Dashboard() {
  return (
    <>
   <h1>Dashboard </h1>
   <Link href="/dashboard/profile">profile</Link><br/>
   <Link href="/dashboard/setting">setting</Link>
    </>
  )
}

export default Dashboard