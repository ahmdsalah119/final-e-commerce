'use client'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { RigesterSchema, RigesterSchemaType } from '@/schema/RigesterSchema/rigester.schema'
import {zodResolver} from "@hookform/resolvers/zod"
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'



export default function Register() {

  let router = useRouter()

const form = useForm<RigesterSchemaType>({
defaultValues:{
 name :"",
 email :"",
 password:"",
 rePassword :"",
 phone :""
},
resolver : zodResolver(RigesterSchema)
})

async function handleRegister(values:RigesterSchemaType){
  try{
 let res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup',values);
    if (res.data.message === "success"){
      toast.success("You Registered Successfully", {position : 'top-center',duration:2000})
        router.push('/login');
    }
  }  
  catch(err){
    console.log();
    toast.error(err.response.data.message,{position :'top-center',duration:2000})
  }
}

  return (
    <>
    <div className="w-1/2 mx-auto my-12">
    <h1 className=' py-6 font-bold text-4xl text-center text-emerald-700'>Register now</h1>
    <Form {...form}>
  <form onSubmit={form.handleSubmit(handleRegister)}>
    <FormField
    control={form.control}
    name="name"
    render={({field}) => (
      <FormItem>
        <FormLabel>Name:</FormLabel>
        <FormControl>
          <Input {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel>email:</FormLabel>
        <FormControl>
          <Input type='email' {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="password"
    render={({field}) => (
      <FormItem>
        <FormLabel>Password:</FormLabel>
        <FormControl>
          <Input type='password' {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={form.control}
    name="rePassword"
    render={({field}) => (
      <FormItem>
        <FormLabel>rePassword:</FormLabel>
        <FormControl>
          <Input type='password' {...field}></Input>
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
        <FormLabel>Phone:</FormLabel>
        <FormControl>
          <Input type='tel' {...field}></Input>
        </FormControl>
        <FormDescription />
        <FormMessage />
      </FormItem>
    )}
  />
<Button className='mt-4 cursor-pointer w-full bg-amber-500'>Register Now</Button>
  </form>
    </Form>
    
    </div>
    
    </>
  )
}
