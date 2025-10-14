'use client'

import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { useParams, useRouter } from 'next/navigation'
import { CheckoutSchemaType, CheckoutSchema } from '@/schema/CheckoutSchema/checkout.schema'
import CashCheckout from '@/checkoutActions/cashCheckout.action'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function CashCheck() {
  const [cashpay, setcashpay] = useState<any[]>([]);
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();

  const form = useForm<CheckoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(CheckoutSchema),
  });

  async function handleCashCheckout(values: CheckoutSchemaType) {
    const res = await CashCheckout(id, values);
    console.log(res);

    if (res?.status === "success") {
      setcashpay(res.data);
      toast.success("Successfully", { position: "top-center", duration: 2000 });
    } else {
      toast.error("Something went wrong");
    }
  }

  return (
    <>
      <div className="w-1/2 mx-auto my-12">
        <h1 className="py-6 font-bold text-4xl text-center text-emerald-700">
          Checkout now
        </h1>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleCashCheckout)}>
            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Details:</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone:</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City:</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="mt-4 cursor-pointer w-full bg-amber-500">
              Pay with cash
            </Button>
          </form>
        </Form>
      </div>
<div className=" w-1/2 mx-auto my-12">
 <div className=" mx-auto my-12">
    {cashpay?.cartItems?.map((item: any, index: number) => (
  <div className=" py-7 mx-auto" key={item._id || index}>
    <div className=" w-full ">
      <Table>
        <TableCaption>Your order status.</TableCaption>
        <TableHeader>
          <TableRow>
            
            <TableHead>isPaid</TableHead>
            <TableHead>paymentMethodType</TableHead>
            <TableHead className="text-right">totalOrderPrice</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            
            <TableCell>{cashpay.isPaid ? "Yes" : "No"}</TableCell>
            <TableCell>{cashpay.paymentMethodType}</TableCell>
            <TableCell className="text-right">{cashpay.totalOrderPrice}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </div>
))}
</div>
</div>
    </>
  );
}
