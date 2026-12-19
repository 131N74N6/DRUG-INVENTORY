import Elysia from "elysia";
import { authMiddleware } from "./auth.middleware";
import authService from "./auth.service";
import { authSchema } from "./auth.model";

const authRouters = new Elysia({ prefix: "/api/v1/auths" })
.use(authMiddleware)
.post("/sign-in", async ({ body, cookie, jwt }) => {
    const user = await authService.signIn(body);
    const newToken = await jwt.sign({ _id: user._id.toString(), role: user.role });

    cookie.access_token.set({
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
        sameSite: "lax",
        value: newToken
    });

    return { data: newToken, message: "Sign in successful" }
}, {
    body: authSchema.signIn
})
.post("/sign-out", async ({ cookie }) => {
    cookie.access_token.remove();
    return { message: "Sign out successful" };
})
.post("/sign-up", async ({ body }) => {
    await authService.signUp(body);
    return { message: "Sign up successful" }
}, {
    body: authSchema.signUp
});

export default authRouters;