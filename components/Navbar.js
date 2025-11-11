import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className="bg-gray-300 h-16 flex items-center px-8 shadow-md justify-between">
      <div className='text-xl text-blue-600 font-bold'>
        MTask
      </div>
      <div>
        <ul className="flex flex-row gap-10">
        <li>
          <Link href="/" className="hover:text-blue-600 font-medium">Home</Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-blue-600 font-medium">About</Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-blue-600 font-medium">Contact Us</Link>
        </li>
      </ul>
      </div>
    </div>
  )
}

export default Navbar
