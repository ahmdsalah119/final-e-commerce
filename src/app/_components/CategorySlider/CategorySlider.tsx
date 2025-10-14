import React from 'react'
import CategorySwiper from '../CategorySwiper/CategorySwiper';

export default async function CategorySlider() {

    let response = await fetch('https://ecommerce.routemisr.com/api/v1/categories');
    let {data} = await response.json();

    


  return (
    <>
    <CategorySwiper data={data}/>
    </>
  )
}
