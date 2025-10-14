'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { CategoryType } from '@/type/category.type';
import Image from 'next/image';


export default function CategorySwiper({data}:{data:CategoryType[]}) {
  return (
    <>
    <div className="w-[80%] py-4 container mx-auto ">
      <h1 className='text-slate-600 p-2'>Category Slider</h1>
      <Swiper
      spaceBetween={0}
      slidesPerView={6}
      modules={[Autoplay]}
      autoplay={{delay:2000}}
    >
        {data.map((category)=>
      <SwiperSlide key={category._id}>
        <img src={category.image} width={500} height={500} alt="test" className=' w-full object-cover h-[200px]'/>
        <p className='text-center font-bold text-emerald-600'>{category.name}</p>
        </SwiperSlide>
        )}
    </Swiper>

    </div>
    
    </>
  )
}
