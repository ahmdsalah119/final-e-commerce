

export default async function getBrands(){

    let res =  await fetch(`https://ecommerce.routemisr.com/api/v1/brands`,{
        method:"GET",
        next:{revalidate:60}
    });
     let { data } = await res.json();
    return data;
}