// import { betterAuth } from "better-auth"
// import { mongodbAdapter } from "better-auth/adapters/mongodb";
// import { admin } from "better-auth/plugins";
// import { createAccessControl } from "better-auth/plugins/access";
// import { db } from "../mongodb/mongodb.service";

import { DrugStoreApiError } from "../error/error.service";
import { TAuth } from "./auth.model";
import authRepository from "./auth.repository";

// const statement = {
//     user: ["create", "read", "update", "delete"],
//     transactions: ["create", "read", "update", "delete"],
//     carts: ["create", "read", "update", "delete"],
//     drugs: ["create", "read", "update", "delete"]
// } as const;

// const ac = createAccessControl(statement);

// const adminRole = ac.newRole({
//     user: ["create", "read", "update", "delete"],
//     transactions: ["read", "delete"],
//     drugs: ["create", "read", "update", "delete"]
// });

// const pharmacistRole = ac.newRole({
//     drugs: ["create", "read", "update", "delete"],
//     transactions: ["read"]
// });

// const cashierRole = ac.newRole({
//     drugs: ["read"],
//     carts: ["create", "read", "update", "delete"],
//     transactions: ["read", "delete"]
// });

// export const authServiceApi = betterAuth({
//     database: mongodbAdapter(db()),
//     secret: import.meta.env.BETTER_AUTH_SECRET,
//     baseURL: import.meta.env.BETTER_AUTH_URL,

//     databaseHooks: {
//         session: {
//             delete: {
//                 after: async (session) => {
//                     if (session?.id) {
//                         const database = db();
//                         await database.collection("session").deleteOne({ id: session.id });
//                     }
//                 }
//             }
//         }
//     },

//     emailAndPassword: {
//         autoSignIn: false,
//         enabled: true,
//         minPasswordLength: 8,
//         maxPasswordLength: 128
//     },

//     session: {
//         expiresIn: 60 * 60 * 24 * 7,    // 7 days
//         updateAge: 60 * 60 * 24,         // Update every 24 hours
//         cookieCache: {
//             enabled: true,
//             maxAge: 60 * 5                  // Cache 5 minutes
//         }
//     },

//     plugins: [
//         admin({
//             ac,
//             adminRoles: ["admin", "pharmacist"],
//             defaultRole: "cashier",
//             roles: {
//                 admin: adminRole,
//                 pharmacist: pharmacistRole,
//                 cashier: cashierRole
//             }
//         })
//     ],

//     user: {
//         roles: ["admin", "pharmacist", "cashier"], 
//         defaultRole: "cashier",
//         additionalFields: {
//             address: { type: "string", required: true },
//             gender: { type: "string", required: true },
//             image_filename: { type: "string", required: true },
//             image_filetype: { type: "string", required: true },
//             image_public_id: { type: "string", required: true },
//             image_resource_type: { type: "string", required: true },
//             phone: { type: "string", required: true },
//         }
//     },

//     advanced: {
//         cookies: {
//             session_token: {
//                 attributes: {
//                     secure: process.env.NODE_ENV === "production", // Hanya kirim via HTTPS di produksi
//                     httpOnly: true,  // Mencegah akses via JavaScript (XSS protection)
//                     sameSite: "lax", // Mencegah CSRF
//                 }
//             }
//         }
//     }
// });

class AuthService {
    async signIn(props: TAuth["signIn"]) {
        const userFound = await authRepository.findUserByEmail(props.email);
        if (!userFound) throw new DrugStoreApiError(404, "User not found");

        const isPasswordMatched = await Bun.password.verify(props.password, userFound.password);
        if (!isPasswordMatched) throw new DrugStoreApiError(401, "Invalid credentials");

        return userFound;
    }

    async signUp(props: TAuth["signUp"]) {
        const emailFound = await authRepository.findUserByEmail(props.email);
        if (emailFound) throw new DrugStoreApiError(409, "Email already exists");

        const usernameFound = await authRepository.findUserByUsername(props.username);
        if (usernameFound) throw new DrugStoreApiError(409, "Username already exists");

        const hashedPassword = await Bun.password.hash(props.password, { algorithm: "bcrypt" });
        await authRepository.addUser({ ...props, password: hashedPassword });
    }
}

const authService = new AuthService();

export default authService;