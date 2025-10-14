'use client'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import {zodResolver} from "@hookform/resolvers/zod"
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { LoginSchema, LoginSchemaForm } from '@/schema/LoginSchema/login.schema'
import {signIn} from 'next-auth/react'



export default function login() {

  let router = useRouter()

const form = useForm<LoginSchemaForm>({
defaultValues:{
 email :"",
 password:"",
},
resolver : zodResolver(LoginSchema)
})

async function handleLogin(values:LoginSchemaForm ){

let response = await signIn("credentials",{
  email : values.email,
  password : values.password,
  redirect : false,
  callbackUrl:"/",
});

 if (response?.ok){
      toast.success("You Loged in Successfully", {position : 'top-center',duration:2000});
        window.location.href="/";
    } else{
    toast.error(response?.error,{position :'top-center',duration:2000});
  }
}
  return (
    <>
    <div className="w-1/2 mx-auto my-12">
    <h1 className=' py-6 font-bold text-4xl text-center text-emerald-700'>Login now</h1>
    <Form {...form}>
  <form onSubmit={form.handleSubmit(handleLogin)}>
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
<Button className='mt-4 cursor-pointer w-full bg-amber-500'>Login</Button>
  </form>
    </Form>
    
    </div>
    
    </>
  )
}

