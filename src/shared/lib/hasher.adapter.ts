import { hash,compare } from "bcrypt";
const SALT_ROUNDS=10;
export const generateHash=async (password:string)=>{
    return await hash(password,SALT_ROUNDS);
}
export const verifyPassword=async(password:string,hash:string)=>{
    return await compare(password,hash);
}