import Elysia from "elysia";
import jwt from "@elysiajs/jwt";
import { DrugStoreApiError } from "../error/error.service";
import { TAuth } from "./auth.model";
import userRepository from "../users/user.repository";

const jwtConfig = jwt({
    name: "jwt",
    secret: process.env.JWT_SECRET!,
    exp: "7d"
});

export const authMiddleware = new Elysia({ name: "auth.middleware" })
.use(jwtConfig)
.derive({ as: "scoped" }, async ({ cookie, jwt, request }) => {
    const authHeader = request.headers.get("Authorization");
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    const cookieToken = cookie.access_token?.value as string | undefined;

    const token = bearerToken || cookieToken;
    if (!token) return { user: null };

    const verifiedToken = await jwt.verify(token);
    if (!verifiedToken) return { user: null };

    const jwtPayload = verifiedToken as Partial<TAuth["jwtPayload"]>;
    if (!jwtPayload._id) return { user: null };
    
    const currentUser = await userRepository.showUserById(jwtPayload._id);
    if (!currentUser) return { user: null };

    return {
        user: {
            _id: jwtPayload._id,
            role: currentUser.role ?? "cashier"
        }
    }
})
.macro({
    auth: {
        async resolve({ user }) {
            if (!user) throw new DrugStoreApiError(401, "Unauthorized");
            return { user }
        }
    },
    role: (allowedRoles: string[]) => ({
        async resolve({ user }) {
            if (!user) throw new DrugStoreApiError(401, "Unauthorized");

            const usersRole = user.role ?? "cashier";

            if (!allowedRoles.includes(usersRole)) {
                throw new DrugStoreApiError(403, "You are not allowed to access");
            }

            return { user }
        }
    })
});