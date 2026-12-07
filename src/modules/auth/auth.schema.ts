import * as z from "zod";

const EmailSchema = z.email("Invalid email");
const PasswordSchema = z.string().trim().min(8, { error: "At least 8 characters are required." }).max(30, { error: "Maximum 30 characters" });

export const RegisterSchema = z.object({
    name: z.string().trim().min(3, "At least 3 characters"),
    email: EmailSchema,
    password: PasswordSchema
});
export type RegisterInputType = z.infer<typeof RegisterSchema>

export const LoginSchema = z.object({
    email: EmailSchema,
    password: PasswordSchema
})
export type LoginInputType = z.infer<typeof LoginSchema>;