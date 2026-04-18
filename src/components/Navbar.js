import { Span } from 'next/dist/trace'
import React from 'react'

const Navbar = () => {
  return (
    <div className='text-white'>
      <div></div>   
      <Span>Home</Span>
      <Span>About</Span>
      <Span>Services</Span>
      <Span>Contact</Span>
    </div>
  )
}

export default Navbar
