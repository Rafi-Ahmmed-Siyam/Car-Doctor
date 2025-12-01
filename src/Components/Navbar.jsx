'use client';
import { signOut, useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function Navbar() {
   const { data: session, status } = useSession();
   console.log('Signin Status=======>', status, session);
   const navLinks = (
      <>
         <li>
            <Link href={'/'}>Home</Link>
         </li>
         <li>
            <Link href={'/'}>About</Link>
         </li>
         <li>
            <Link href={'/'}>Service</Link>
         </li>
         <li>
            <Link href={'/'}>Blog</Link>
         </li>
         <li>
            <Link href={'/'}>Contact</Link>
         </li>
         <li>
            <Link href={'/MyBookings'}>My Bookings</Link>
         </li>
      </>
   );
   return (
      <nav>
         <div className="navbar bg-white shadow-sm">
            <div className="navbar-start">
               <div className="dropdown">
                  <div
                     tabIndex={0}
                     role="button"
                     className="btn btn-ghost lg:hidden"
                  >
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                     >
                        {' '}
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth="2"
                           d="M4 6h16M4 12h8m-8 6h16"
                        />{' '}
                     </svg>
                  </div>
                  <ul
                     tabIndex="-1"
                     className="menu menu-sm dropdown-content  rounded-box z-1 mt-3 w-52 p-2 shadow"
                  >
                     {navLinks}
                  </ul>
               </div>
               <Link href={'/'}>
                  <Image
                     src={'/logo.svg'}
                     loading="eager"
                     alt="logo"
                     width={87}
                     height={30}
                     className="w-20 h-auto"
                  />
               </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
               <ul className="menu menu-horizontal px-1">{navLinks}</ul>
            </div>
            <div className="navbar-end gap-2">
               {status === 'authenticated' ? (
                  <>
                     <div className="w-10 rounded-full">
                        <Image
                           src={
                              session?.user?.image ||
                              'https://i.ibb.co/fYrk3K68/user-1.png'
                           }
                           loading="eager"
                           alt="logo"
                           width={87}
                           height={30}
                           className="w-20 h-auto rounded-full border-2 border-green-400"
                        />
                     </div>
                     <button onClick={() => signOut()} className="btn">
                        Logout
                     </button>
                  </>
               ) : (
                  <>
                     <Link href={'/Register'} className="btn">
                        Register
                     </Link>
                     <Link href={'/Login'} className="btn">
                        Login
                     </Link>
                  </>
               )}

               <button className="btn btn-outline text-orange-600 border border-orange-500">
                  Appointment
               </button>
            </div>
         </div>
      </nav>
   );
}
