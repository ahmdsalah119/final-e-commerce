import getProducts from '@/api/product.api'
import React from 'react'
import SingleProduct from '../SingleProduct/SingleProduct';
import { ProductType } from '@/type/product.type';

export default async function AllProduct() {

    let data = await getProducts();
    
  return (
    <>
    <div className="container w-[100%] m-auto my-12 p-2">
          <div className="flex flex-wrap gap-0.4">
            {data.map((currentProduct :ProductType) => (
          <SingleProduct key={currentProduct.id} product={currentProduct}/>
          ))}
            </div>
          </div>
    
    </>
  )
}
