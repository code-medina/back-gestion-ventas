import jwt from "jsonwebtoken";

import { randomUUID } from "node:crypto"
import type { UserType } from "../../modules/users/users.schema.js";

const ACCESS_SECRET = process.env.ACCESS_SECRET;

const REFRESH_SECRET = process.env.REFRESH_SECRET;

type UserBasic = Pick<UserType, "id" | "role">;

if (!ACCESS_SECRET || !REFRESH_SECRET) {
    throw new Error(" token enviroment are required");

}
export const createAccessToken = (user: UserBasic) => {

    return jwt.sign({ userId: user.id, role: user.role }, ACCESS_SECRET, {
        expiresIn: "1h",
        subject: "access token"
    })
}
export const createRefreshToken = (user: UserBasic) => {

    const jti = randomUUID()
    return jwt.sign({ userId: user.id, role: user.role, jti }, ACCESS_SECRET, {
        expiresIn: "7d",
        subject: "refresh token",
    })
}