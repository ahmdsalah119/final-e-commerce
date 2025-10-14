'use client'
import React from 'react'
import imag1 from '../../../../public/images/e-commerce-1.jpg'
import imag2 from '../../../../public/images/e-commerce-2.jpg'
import imag3 from '../../../../public/images/e-commerce-3.jpg'
import imag4 from '../../../../public/images/e-commerce-4.jpg'
import imag5 from '../../../../public/images/e-commerce-5.jpg'
import imag6 from '../../../../public/images/e-commerce-6.jpg'
import imag7 from '../../../../public/images/e-commerce-7.jpg'
import imag8 from '../../../../public/images/e-commerce-8.jpg'
import imag9 from '../../../../public/images/e-commerce-9.jpg'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';


export default function MainSlider() {
  return (
    <>
    <div className="w-[80%] mx-auto py-5 my-2 flex">
    <div className="w-3/4">
    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Autoplay]}
      autoplay={{delay:2000}}
    >
      <SwiperSlide><Image src={imag1} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide> <Image src={imag4} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide> <Image src={imag5} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide> <Image src={imag6} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide> <Image src={imag7} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide> <Image src={imag8} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
      <SwiperSlide> <Image src={imag9} alt="test" className=' w-full object-cover h-[400px]'/></SwiperSlide>
    </Swiper>
   
    </div>    
    <div className="w-1/4">
    <Image src={imag2} alt="test" className=' w-full object-cover h-[200px]' />
    <Image src={imag3} alt="test" className=' w-full object-cover h-[200px]' />
    </div>    
        
        
    </div>    
    
    </>
  )
}
