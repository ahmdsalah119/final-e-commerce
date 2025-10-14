
import getCategories from '@/api/category.api';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CategoryType } from '@/type/category.type';
import Link from 'next/link';
import React from 'react'


export default async function Categories() {

let data = await getCategories();

console.log(data)
  return <>
<h1 className='font-bold text-2xl text-emerald-600 text-center py-10'>
  ALL Categories
</h1>

<div className="container w-[80%] mx-auto">
  <div className="flex flex-wrap justify-center gap-6">
    {data.map((currentCategory: CategoryType) => (
      <div
        key={currentCategory._id}
        className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 flex justify-center"
      >
        <Link
          href={`/categories/${currentCategory._id}`}
          className="block w-full max-w-[320px]"
        >
          <div className="border rounded-md shadow-sm hover:shadow-lg transition-all duration-300 h-[300px] flex flex-col justify-between overflow-hidden bg-white">
            <div className="flex justify-center items-center flex-grow ">
              <img
                src={currentCategory.image}
                alt=""
                className="object-cover w-full h-64"
              />
            </div>
            <div className="text-center py-1">
              <p className="text-green-600 text-xl font-semibold">
                {currentCategory.name}
              </p>
            </div>
          </div>
        </Link>
      </div>
    ))}
  </div>
</div>
  </>
}