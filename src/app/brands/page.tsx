import getBrands from '@/api/brand.api'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { brandType } from '@/type/brand.types';
import { METHODS } from 'http'
import Link from 'next/link';
import React from 'react'

export default async function Brands() {

let data = await getBrands();

console.log(data)
  return <>
 
    <h1 className='text-bold text-2xl text-emerald-600 text-center py-10'>ALL Brands</h1>
    <div className="container w-[80%] mx-auto ">
      <div className="flex flex-wrap gap-0.4 ">
      {data.map((currentBrands : brandType)=>(
         <div className='w-full md:w-1/2 lg:w-1/4 xl:w-1/5 ' key={currentBrands._id} >
        <div className="brand p-3 ">
          <Card className='gap-2 p-2 hover:shadow-2xl'>
            <Link href={`/brands/${currentBrands._id}`}>
            <CardHeader>
              <CardTitle>
                <img src={currentBrands.image} alt="" />
              </CardTitle>
              <CardDescription className='text-green-500'>{currentBrands.name}</CardDescription>
            </CardHeader>
            </Link>
            </Card>
          </div>
        </div>
    ))}

    </div>
    </div>

  </>
}