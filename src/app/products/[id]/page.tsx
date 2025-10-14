import React from 'react'
import { Button } from '@/components/ui/button';
import { ProductType } from '@/type/product.type';
import SingleProduct from '@/app/_components/SingleProduct/SingleProduct';

export default async function ProductDetails({params}:{params:Promise<{id:string}>}) {
let {id} = await params;

let response = await fetch( `https://ecommerce.routemisr.com/api/v1/products/${id}`);
let {data} = await response.json();


  return (
    <>
    <div className="container w-full lg:w-[70%] flex mx-auto justify-center items-center py-15">
        <div className="productimg lg:1/4">
        <div className="p-4 flex items-center justify-center">
            <img src={data.imageCover} className='w-[50%]' alt="" />
            </div>
        </div>
        <div className="productdata w-full lg:3/4 p-5 gap-4">
        <div className="p-4 flex flex-col gap-y-5">
            <p className='text-emerald-600 font-bold'>{data.slug}</p>
            <p>{data.description}</p>
            <p>{data.category.name}</p>
             <div className="flex w-full justify-between">
            <span>{data.price} EGP</span>
            <span>{data.ratingsAverage}<i className='fas fa-star text-yellow-300'></i></span>
            </div>
        <Button className='w-full bg-amber-500'>ADD TO CART</Button>
            </div>
        </div>
    </div>  
    </>
  )
}
