
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import Link from 'next/link'
import { ProductType } from '@/type/product.type';
import AddBtn from '../addBtn/addBtn';


export default function SingleProduct({product} :{product:ProductType}) {
  
  return (
    <>
    <div className='w-full md:w-1/2 lg:w-1/4 xl:w-1/5' >
        <div className="product p-3">
          <Card className='gap-2 p-2'>
            <Link href={`/products/${product.id}`}>
            <CardHeader>
              <CardTitle>
                <img src={product.imageCover} alt="" />
              </CardTitle>
              <CardDescription className='text-green-500'>{product.category.name}</CardDescription>
            </CardHeader>
            <CardContent className='font-bold'>
              <p className='line-clamp-1'>{product.slug}</p>
            </CardContent>
            <CardFooter>ُ
            <div className="flex w-full justify-between">
            <span>{product.price} EGP</span>
            <span>{product.ratingsAverage}<i className='fas fa-star text-yellow-300'></i></span>
            </div>
            </CardFooter>
          </Link>
          <div className="flex w-full justify-between">
          <AddBtn id={product.id}/>
          <i className='fa-solid fa-heart cursor-pointer hover:text-red-300'></i>
          </div>
          </Card>
          </div>
        </div>
    </>
)}
