'use client'
import { authOptions } from '@/auth'
import getUserCart from '@/CartActions/getUserCart.action'
import removeCartItems from '@/CartActions/removeCartItems.action'
import updateCartQuantity from '@/CartActions/updateCartQuantity.action'
import getMyToken from '@/utilities/getMyToken'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import React, { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner'
import { id } from 'zod/v4/locales';
import { Button } from '@/components/ui/button';
import clearCart from '@/CartActions/clearCart.action'
import { CartContext } from '../context/CartContext'
import { CartProductType } from '@/type/cart.types'
import Link from 'next/link'


export default function Cart() {
  const [products, setproducts] = useState([])
  const [isloading, setisloading] = useState(true)
  const [removedisable, setremovedisable] = useState(false)
  const [updatedisable, setUpdatedisable] = useState(false)
  const [loadingupdate, setloadingupdate] = useState(false)
  const { numberOfCartItem, setnumberOfCartItem } = useContext(CartContext)!
  const [total, settotal] = useState(0)
  const [cartId, setcartId] = useState("")

  async function getLogedUserCart() {
    try {
      let res = await getUserCart()
      if (res.status === "success") {
        //setstates
        settotal(res.data.totalCartPrice)
        setcartId(res.cartId)
        setproducts(res.data.products)
        setisloading(false)
      }
    }
    catch {
      setisloading(false)
    }
  }

  async function deleteItems(id: string) {
    setremovedisable(true)
    setUpdatedisable(true)
    let res = await removeCartItems(id)
    if (res.status === " success") {
      setproducts(res.data.products)
      toast.success("You deleted from cart", { position: "top-center", duration: 2000 });
      let sum = 0;
      res.data.products.forEach((product: CartProductType) => {
        sum += product.count
      });
      getLogedUserCart();
      setnumberOfCartItem(sum)
      setremovedisable(false)
      setUpdatedisable(false)
    }
    else {
      toast.error("can't delete item", { position: "top-center", duration: 2000 })
      setremovedisable(false)
      setUpdatedisable(false)
    }
  }

  async function updateProduct(id: string, count: string, sign: string) {
    setloadingupdate(true)
    setUpdatedisable(true)
    setremovedisable(true)
    let res = await updateCartQuantity(id, count)
    console.log(res)
    if (res.status === "success") {
      setproducts(res.data.products)
      toast.success("successfuly", { position: "top-center", duration: 2000 });
      if (sign === "+") {
        setnumberOfCartItem(numberOfCartItem + 1)
      }
      else if (sign === "-") {
        setnumberOfCartItem(numberOfCartItem - 1)
      }
      getLogedUserCart();
      setUpdatedisable(false)
      setloadingupdate(false)
      setremovedisable(false)
    }
    else {
      toast.error("can't do right now", { position: "top-center", duration: 2000 });
      setUpdatedisable(false)
      setloadingupdate(false)
      setremovedisable(false)
    }
  }
  async function clear() {
    let res = await clearCart();
    if (res.message === "success") {
      getUserCart()
    }
  }

  useEffect(() => {
    getLogedUserCart()
  }, []);

  if (isloading) {
    return <h1 className='mx-auto w-2/3 py-10 text-black'>Loading ....</h1>
  }
  return <>
    {products?.length > 0 ? (
      <div className="mx-auto w-2/3 py-10 ">
        <Button
          onClick={() => clear()}
          className='flex justify-center bg-red-500 text-white Hover:bg-red-700 cursor-pointer my-4'>Clear Cart</Button>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          <h1 className='text-center text-3xl text-emerald-600 py-2 my-3'>total cart price : {total}</h1>
          <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-16 py-3">
                  Image
                </th>
                <th scope="col" className="px-6 py-3">
                  Product
                </th>
                <th scope="col" className="px-6 py-3">
                  Qty
                </th>
                <th scope="col" className="px-6 py-3">
                  Price
                </th>
                <th scope="col" className="px-6 py-3">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product: CartProductType) =>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td className="p-4">
                    <img
                      src={product.product.imageCover}
                      className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch"></img>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {product.product.title}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <button
                        disabled={updatedisable}
                        onClick={() => updateProduct(product.product.id, `${product.count - 1}`, "-")}
                        className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                        <span className="sr-only">Quantity button</span>
                        <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16" />
                        </svg>
                      </button>
                      <div>
                        {loadingupdate ? <i className='fas fa-spinner fa-spin'></i> : <span>{product.count}</span>}
                      </div>
                      <button
                        disabled={updatedisable}
                        onClick={() => updateProduct(product.product.id, `${product.count + 1}`, "+")}
                        className="inline-flex items-center justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                        <span className="sr-only">Quantity button</span>
                        <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                    {product.price * product.count} EGP
                  </td>
                  <td className="px-6 py-4">
                    <button disabled={removedisable}
                      onClick={() => deleteItems(product.product.id)}
                      className='text-bold text-red-500 disabled:text-white disabled:rounded-3xl disabled:bg-slate-900 cursor-pointer'> Remove</button>
                  </td>
                </tr>)}

            </tbody>
          </table>
        </div>
        <Link href={`/checkout/${cartId}`}>
                <Button className='bg-blue-500 cursor-pointer py-4 text-white hover:bg-blue-800'>Online payment Checkout Now</Button>
        </Link>
          <Link href={`/cashcheckout/${cartId}`}>
                <Button className='bg-blue-500 cursor-pointer py-4 text-white hover:bg-blue-800'>Cash payment Checkout Now</Button>
        </Link>
      </div>) : (<h1 className='mx-auto w-2/3 py-10 text-red-500'>No products added yet</h1>)
    }
  </>
}

