'use server';

import { CheckoutSchemaType } from "@/schema/CheckoutSchema/checkout.schema";
import getMyToken from "@/utilities/getMyToken";

export default async function CashCheckout( cartId :string, formValues:CheckoutSchemaType){

    let token = await getMyToken();
    if(!token) throw new Error("login first");
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,{
        method:"POST",
        headers:{
            token,
          "Content-Type":"application/json",
        },
     body: JSON.stringify({shippingAddress : formValues})
    });
 let payload = await res.json();
    return payload;
}