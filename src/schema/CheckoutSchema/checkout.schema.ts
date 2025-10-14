import { Zen_Tokyo_Zoo } from "next/font/google"
import * as z from "zod"

export const CheckoutSchema = z.object({
    details: z.string().nonempty("add your details"),
    phone :z.string().nonempty("add your phone").regex(/^01[0125][0-9]{8}$/),
    city :z.string().nonempty("add your city").min(6,"minmum length 6 char"),
})

export type CheckoutSchemaType = z.infer<typeof CheckoutSchema>