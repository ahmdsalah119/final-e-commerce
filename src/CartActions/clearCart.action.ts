'use server'

import getMyToken from "@/utilities/getMyToken"

export default async function clearCart(){
    const token = await getMyToken();
    if(!token){
    throw new Error('Please login first');
}
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
        method: "DELETE",
        headers :{token,}
    });
    let payload = await res.json();
    return payload;
}