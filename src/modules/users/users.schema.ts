import * as z from "zod";
export const UserSchema=z.object({
    id:z.uuidv4(),
    name:z.string().trim().min(3,"At least 3 characters are required"),
    email:z.email("Invalid email"),
    isActive:z.boolean().default(true),
    password:z.string().trim().min(8,"At least 8 characters are required."),
    role:z.literal(["ADMIN","SELLER"]).default("SELLER"),
    createdAt:z.iso.datetime(),
    updatedAt:z.iso.datetime(),
})
export type UserType=z.infer<typeof UserSchema>;