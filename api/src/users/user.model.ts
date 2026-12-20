import { t, UnwrapSchema } from "elysia";

export const userSchema = {
    changeRaw: t.Object({
        _id: t.String({ error: "Invalid user data", pattern: "^[0-9A-Fa-f]{24}$" }),
        address: t.String({ error: "Invalid address", minLength: 5 }),
        gender: t.String({ error: "Invalid gender", minLength: 4 }),
        image: t.File({ error: "Invalid file name", maxSize: 6 * 1024 * 1024, type: "image/*" }),
        phone: t.String({ error: "Invalid phone number", minLength: 7 }),
        role: t.String({ minLength: 1, error: "Invalid role" }),
        username: t.String({ minLength: 1, error: "Invalid username" })
    }),

    changeResult: t.Object({
        _id: t.String({ error: "Invalid user data", pattern: "^[0-9A-Fa-f]{24}$" }),
        address: t.String({ error: "Invalid address", minLength: 5 }),
        gender: t.String({ error: "Invalid gender", minLength: 4 }),
        image: t.String({ error: "Unable to access file" }),
        image_filename: t.String({ error: "Invalid file name" }),
        image_filetype: t.String({ error: "Invalid file type" }),
        image_public_id: t.String({ error: "Invalid file" }),
        image_resource_type:  t.String({ error: "Failed to get file" }),
        phone: t.String({ error: "Invalid phone number", minLength: 7 }),
        role: t.String({ minLength: 1, error: "Invalid role" }),
        username: t.String({ minLength: 1, error: "Invalid username" })
    }),
    
    data: t.Object({
        address: t.String({ error: "Invalid address" }),
        created_at: t.Date({ error: "Invalid created at date" }),
        email: t.String({ error: "Invalid email address", format: "email" }),
        gender: t.String({ error: "Invalid gender" }),
        image: t.String({ error: "Invalid image" }),
        image_filename: t.String({ error: "Invalid image file name" }),
        image_filetype: t.String({ error: "Invalid image file type" }),
        image_public_id: t.String({ error: "Invalid file" }),
        image_resource_type: t.String({ error: "Failed to get file" }),
        password: t.String({ error: "Invalid password", minLength: 8 }),
        phone: t.String({ error: "Invalid phone number", minLength: 10, maxLength: 15 }),
        role: t.String({ error: "Invalid role" }),
        updated_at: t.Date({ error: "Invalid updated at date" }),
        username: t.String({ error: "Invalid username" })
    }),

    filter: t.Object({
        _id: t.String({ error: "Invalid user data", pattern: "^[0-9A-Fa-f]{24}$" }),
        limit: t.Number({ maximum: 30, default: 16, error: "Maximum of shown data is 30 and 16 is minimum" }),
        page: t.Number({ default: 1, minimum: 1, error: "Should start from 1" })
    })
}

export type TUser = {
    [k in keyof typeof userSchema]: UnwrapSchema<typeof userSchema[k]>;
}