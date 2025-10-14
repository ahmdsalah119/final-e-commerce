"use client"
import Link from 'next/link';
import React, { useContext } from 'react';
import logo from '../../../../public/images/logo.svg';
import Image from 'next/image';
import { signOut, useSession } from "next-auth/react"
import { CartContext } from '@/app/context/CartContext';




export default function Navbar() {
    const {numberOfCartItem}= useContext(CartContext)!

  const { data: session, status } = useSession()
  

    function Logout(){
        signOut ({callbackUrl : "/login"})
    }

    return (
        <nav className="bg-green-700 text-amber-100">
            <div className='container items-center flex m-auto p-5 justify-between w-full lg:w-[80%] flex-col lg:flex-row'>
                <div className="left items-center">
                    <ul className='flex gap-2 lg:gap-4 items-center' >
                        <div className="flex gap-2 items-center">
                            <Image src={logo} alt="Freshcart" className='w-7' />
                            <li>
                                <Link href='/' className='pr-3'> FRESHCART</Link>
                            </li>
                        </div>
                        <li>
                            <Link href='/'>Home</Link>
                        </li>
                    {session &&  <li>
                            <Link className='relative' href='/cart'>Cart {numberOfCartItem > 0 && <span className='absolute top-[-15px] end-[-10px] size-5 flex rounded-full text-white justify-items-center cursor-pointer'>{numberOfCartItem}</span>}</Link>
                        </li>}
                        <li>
                            <Link href='/wishlist'>WishList</Link>
                        </li>
                        <li>
                            <Link href='/products'>Products</Link>
                        </li>
                        <li>
                            <Link href='/categories'>Categories</Link>
                        </li>
                        <li>
                            <Link href='/brands'>Brands</Link>
                        </li>
                    </ul>
                </div>
                <div className="right items-center  ">
                    <ul className='flex gap-4'>
                        {!session? <>
                        <li>
                            <Link href='/login'>Login</Link>
                        </li>
                        
                        <li>
                            <Link href='/register'>Register</Link>
                        </li>
                        </>: <>
                        <li>
                            <Link href='/signout'>Signout</Link>
                        </li>
                        
                   {/* {session &&  <li> HI{session?.user.name}</li>}  */}
                        </>}
                       
                    </ul>
                </div>
            </div>
        </nav>
    )
}
