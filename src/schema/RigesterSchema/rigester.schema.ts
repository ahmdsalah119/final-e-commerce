import { Zen_Tokyo_Zoo } from "next/font/google"
import * as z from "zod"

export const RigesterSchema = z.object({
    name : z.string().nonempty("add Your name").min(2,"minmum length is 2").max(10,"Maximum length is 10"),
    email: z.email().nonempty("add your e-mail"),
    password :z.string().nonempty("add password").min(6,"minmum length 6 char"),
    rePassword :z.string().nonempty("Please rePassword"),
    phone : z.string().regex(/^01[0251][0-9]{8}$/)
})
.refine((object)=>object.password===object.rePassword,{
    path : ['rePassword'],
    error :"password & rePassword not match"
})
export type RigesterSchemaType = z.infer<typeof RigesterSchema>