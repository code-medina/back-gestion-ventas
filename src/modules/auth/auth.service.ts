import { generateHash } from "../../shared/lib/hasher.adapter.js";
import type { RegisterInputType } from "./auth.schema.js";
import { prisma } from "../../db.js"
import { createAccessToken, createRefreshToken } from "../../shared/lib/jwt.js";

class AuthService {

    async register(data: RegisterInputType) {
        const { email, password, name } = data;
        console.log(email, password);
        // verificar si email ya es
        const passwordHash = await generateHash(password)
        console.log(passwordHash);
        const role = "SELLER";
        const isActive = true;
        //crear usuario en base de datos
        const newUser = await prisma.user.create({ data: { email, password: passwordHash, role, isActive, name } })
        return newUser;

    }
    async login(data: unknown) {
        console.log(data);
        const access = createAccessToken({ id: "1", role: "ADMIN" });

        const refresh = createRefreshToken({ id: "1", role: "ADMIN" });
        console.log(access, refresh)
        // verifica si esta el usuario
        // verifica si la constroseña es valida
        // crea token y refresh
        // retorn user token y refresh
        return { access, refresh };
    }
}
export const authService = new AuthService();