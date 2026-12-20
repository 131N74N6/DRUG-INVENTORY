import { t, UnwrapSchema } from "elysia";
// import { authServiceApi } from "./auth.service"

// export type Session = typeof authServiceApi.$Infer.Session;
// export type User = typeof authServiceApi.$Infer.Session.user;
// export type AuthServiceApi = typeof authServiceApi;

export const authSchema = {
    jwtPayload: t.Object({
        _id: t.String({ error: "invalid drug data", pattern: "^[0-9A-Fa-f]{24}$" }),
        role: t.String({ error: "Invalid role" }),
    }),

    signIn: t.Object({
        email: t.String({ error: "Invalid email address", format: "email" }),
        password: t.String({ error: "Invalid password", minLength: 8 })
    }),

    signUp: t.Object({
        address: t.String({ error: "Invalid address" }),
        email: t.String({ error: "Invalid email address", format: "email" }),
        gender: t.String({ error: "Invalid gender" }),
        password: t.String({ error: "Invalid password", minLength: 8 }),
        phone: t.String({ error: "Invalid phone number", minLength: 10, maxLength: 15 }),
        role: t.String({ error: "Invalid role" }),
        username: t.String({ error: "Invalid username" })
    })
}

export type TAuth = {
    [a in keyof typeof authSchema]: UnwrapSchema<typeof authSchema[a]>;
}