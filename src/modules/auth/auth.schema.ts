import * as z from "zod";

export const RegisterSchema = z.object({
    name:z.string().trim().min(3,"At least 3 characters"),
    email: z.email("Invalid email"),
    password: z.string().trim().min(8, { error: "At least 8 characters are required." }).max(30,{error:"Maximum 30 characters"})
});
export type RegisterInputType = z.infer<typeof RegisterSchema>