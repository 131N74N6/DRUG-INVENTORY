import { t, UnwrapSchema } from "elysia";
import { ObjectId } from "mongodb";
// import { authServiceApi } from "./auth.service"

// export type Session = typeof authServiceApi.$Infer.Session;
// export type User = typeof authServiceApi.$Infer.Session.user;
// export type AuthServiceApi = typeof authServiceApi;

export const authSchema = {
    data: t.Object({
        address: t.String({ error: "Invalid address" }),
        created_at: t.Date({ error: "Invalid created at date" }),
        email: t.String({ error: "Invalid email address", format: "email" }),
        gender: t.String({ error: "Invalid gender" }),
        image: t.String({ error: "Invalid image" }),
        image_filename: t.String({ error: "Invalid image filename" }),
        image_filetype: t.String({ error: "Invalid image filetype" }),
        image_public_id: t.String({ error: "Invalid image public id" }),
        image_resource_type: t.String({ error: "Invalid image resource type" }),
        password: t.String({ error: "Invalid password", minLength: 8 }),
        phone: t.String({ error: "Invalid phone number", minLength: 10, maxLength: 15 }),
        role: t.String({ error: "Invalid role" }),
        updated_at: t.Date({ error: "Invalid updated at date" }),
        username: t.String({ error: "Invalid username" })
    }),

    jwtPayload: t.Object({
        _id: t.Transform(
            t.String({ error: "invalid drug data", pattern: "^[0-9A-Fa-f]{24}$" }))
            .Decode((id) => new ObjectId(id)).Encode((id) => id.toHexString()
        ),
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