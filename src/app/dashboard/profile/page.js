"use client"

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
 function Profile() {
const router = useRouter()
   const [name ,setName]=useState([])
   useEffect(()=>{
      async function data(){
 const res =  await fetch("https://jsonplaceholder.typicode.com/users")
//  console.log(await res.json())
   const name =  await res.json()
    setName(name )
      }
      data()
   },[])
 
   const hanleclick = (name)=>{
 router.push(`https://${name }`)
   }
  return (
    <div>
      {
         name.map(items=>(
            <li onClick={()=>hanleclick(items.website)} key={items.id}>{items.username}</li>
         ))
      }
    </div>
  )
}

export default Profile