'use client'
import { CartContext } from '@/app/context/CartContext'
import addToCart from '@/CartActions/addToCart.actions'
import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { toast } from 'sonner'
import { id } from 'zod/v4/locales'



export default function AddBtn({id} : {id: string}) {
    const { numberOfCartItem, setnumberOfCartItem } = useContext(CartContext)!
  

  async function checkAddProduct(id : string){
    
     let res = await addToCart(id)
    if( res.status === "success"){
      toast.success("You added to cart",{position :"top-center", duration:2000,});
      setnumberOfCartItem(numberOfCartItem + 1);
    }
    else{
            toast.error(res.message,{position :"top-center", duration:2000,});

    }
  }

  return <>

   <Button onClick={()=> checkAddProduct(id)} className='cursor-pointer'>Add to cart</Button>
  </>
}
