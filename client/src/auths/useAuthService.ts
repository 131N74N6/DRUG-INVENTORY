import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createAuthClient } from "better-auth/client";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { AuthServiceApi } from "../../../api/src/auths/auth.model";
import useAuthStore from "./useAuthStore";
import api from "../cores/api.core";
import useAlertStore from "./useAuthStore";

export default function useAuthService() {
    const queryClient = useQueryClient();
    const setMessage = useAlertStore((state) => state.setMessage);

    const signedInEmail = useAuthStore((state) => state.signedInEmail);
    const signedInPassword = useAuthStore((state) => state.signedInPassword);
    const resetSignInState = useAuthStore((state) => state.resetSignInState);

    const signedUpEmail = useAuthStore((state) => state.signedInEmail);
    const signedUpPassword = useAuthStore((state) => state.signedUpPassword);
    const resetSignUpState = useAuthStore((state) => state.resetSignUpState);

    const authClient = createAuthClient({
        baseURL: import.meta.env.VITE_BASE_API_URL,
        plugins: [inferAdditionalFields<AuthServiceApi>()],
        fetchOptions: { credentials: "include" }
    })

    return {
        parseAuthError: (error: any): string => {
            const message = error.message || "";

            if (message.includes("Invalid email address")) return "Invalid email address";

            if (message.includes("Too small: expected string to have >=1 characters")) {
                if (message.includes("password")) return "Password is required";
                if (message.includes("email")) return "Email is required";
            }

            if (message.includes("password") && message.includes("minPasswordLength")) {
                return "Password length must be 8 characters";
            }

            if (message.includes("email") && message.includes("already exist")) {
                return "Email already exists";
            }

            return message || "An unknown error occurred";
        },
        
        signIn: useMutation({
            mutationFn: async () => {
                const request = await authClient.signIn.email({
                    email: signedInEmail.trim(),
                    password: signedInPassword.trim()
                });

                if (request.error) throw new Error(request.error.message);
                return request.data.user;
            },
            onError: (error) => {
                const errorMessage = this.parseAuthError(error);
                setMessage(errorMessage);
            },
            onSuccess: async () => {
                await queryClient.invalidateQueries({ queryKey: ["current-user"] });
                resetSignInState();
            }
        }),

        signOut: useMutation({
            mutationFn: async () => {
                const request = await authClient.signOut();
                if (request.error) throw new Error(request.error.message);
                return request.data;
            },
            onError: (error) => {
                const errorMessage = this.parseAuthError(error);
                setMessage(errorMessage);
            },
            onSuccess: () => {
                resetSignInState();
                resetSignUpState();
            }
        }),

        signUp: useMutation({
            mutationFn: async () => {
                const request = await authClient.signUp.email({
                    email: signedUpEmail.trim(),
                    password: signedUpPassword.trim()
                });

                if (request.error) throw new Error(request.error.message);
                return request.data.user;
            },
            onError: (error) => {
                const errorMessage = this.parseAuthError(error);
                setMessage(errorMessage);
            },
            onSuccess: async () => {
                await queryClient.invalidateQueries({ queryKey: ["current-user"] });
                resetSignUpState();
            }
        }),
        
        showcurrentUser: useQuery({
            queryFn: async () => {
                const [myResponse, sessionResponse] = await Promise.all([
                    api.request<any>("/api/v1/users/me", { method: "GET" }),
                    authClient.getSession()
                ]);

                if (!myResponse || !sessionResponse) return null;

                return {
                    _id: myResponse.data._id,
                    address: myResponse.data.address,
                    createdAt: myResponse.data.createdAt,
                    email: myResponse.data.email,
                    gender: myResponse.data.gender,
                    image: myResponse.data.image,
                    image_filename: myResponse.data.image_filename,
                    image_filetype: myResponse.data.image_filetype,
                    image_public_id: myResponse.data.image_public_id,
                    image_resource_type: myResponse.data.image_resource_type,
                    name: myResponse.data.name,
                    phone: myResponse.data.phone,
                    role: myResponse.data.role,
                    user_session: sessionResponse.data?.session ?? null
                }
            },
            queryKey: ["current-user"],
            retry: false
        })
    }
}