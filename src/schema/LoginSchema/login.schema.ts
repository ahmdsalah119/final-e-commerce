import { Zen_Tokyo_Zoo } from "next/font/google"
import * as z from "zod"

export const LoginSchema = z.object({
    email: z.email().nonempty("add your e-mail"),
    password :z.string().nonempty("add password").min(6,"minmum length 6 char"),
})

export type LoginSchemaForm = z.infer<typeof LoginSchema>