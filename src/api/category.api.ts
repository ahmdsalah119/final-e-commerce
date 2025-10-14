export default async function getCategories(){
    let res =  await fetch(`https://ecommerce.routemisr.com/api/v1/categories`,{
        method:"GET",
        next:{revalidate:60}
    });
     let { data } = await res.json();
    return data;
}