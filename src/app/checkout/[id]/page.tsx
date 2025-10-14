'use client'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import {zodResolver} from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useParams, useRouter } from 'next/navigation'
import {signIn} from 'next-auth/react'
import {CheckoutSchemaType,CheckoutSchema} from '@/schema/CheckoutSchema/checkout.schema'
import onlinePayment from '@/checkoutActions/onlineCheckout.action'



export default function Checkout() {
let {id} : {id : string} = useParams();
  let router = useRouter()

const form = useForm<CheckoutSchemaType>({
defaultValues:{
 details :"",
 phone:"",
 city:"",
},
resolver : zodResolver(CheckoutSchema)
})

async function handleCheckout(values:CheckoutSchemaType ){
console.log(values)
let res = await onlinePayment( id ,"" , values)
if(res.status === "success"){
  window.location.href = res.session.url
}

}
  return (
    <>
    <div className="w-1/2 mx-auto my-12">
    <h1 className=' py-6 font-bold text-4xl text-center text-emerald-700'>Checkout now</h1>
    <Form {...form}>
  <form onSubmit={form.handleSubmit(handleCheckout)}>
  <FormField
    control={form.control}
    name="details"
    render={({field}) => (
      <FormItem>
        <FormLabel>details:</FormLabel>
        <FormControl>
          <Input type='text' {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="phone"
    render={({field}) => (
      <FormItem>
        <FormLabel>phone:</FormLabel>
        <FormControl>
          <Input type='tel' {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="city"
    render={({field}) => (
      <FormItem>
        <FormLabel>city:</FormLabel>
        <FormControl>
          <Input type='text' {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
<Button className='mt-4 cursor-pointer w-full bg-amber-500'>Pay Now</Button>
  </form>
    </Form>
    
    </div>
    
    </>
  )
}

