import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useAuthStore from "./useAuthStore";
import api from "../cores/api_core";
import useAlertStore from "../alert/useAlertStore";
import type { ISignIn, ISignUp } from "./auth_model";
import { useNavigate } from "react-router-dom";
import type { IUser } from "../users/user_model";

export default function useAuthService() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const setMessage = useAlertStore((state) => state.setMessage);

    const signedInEmail = useAuthStore((state) => state.signedInEmail);
    const signedInPassword = useAuthStore((state) => state.signedInPassword);
    const resetSignInState = useAuthStore((state) => state.resetSignInState);

    const signedUpEmail = useAuthStore((state) => state.signedUpEmail);
    const signedUpPassword = useAuthStore((state) => state.signedUpPassword);
    const signedUpName = useAuthStore((state) => state.signedUpName);
    const signedUpAddress = useAuthStore((state) => state.signedUpAddress);
    const signedUpGender = useAuthStore((state) => state.signedUpGender);
    const signedUpPhone = useAuthStore((state) => state.signedUpPhone);
    const signedUpRole = useAuthStore((state) => state.signedUpRole);
    const resetSignUpState = useAuthStore((state) => state.resetSignUpState);
    
    const signIn = useMutation({
        mutationFn: async () => {
            const data = JSON.stringify({ email: signedInEmail, password: signedInPassword });
            const endpoint = "/api/v1/auths/sign-in";
            await api.request<ISignIn>(endpoint, { body: data, method: "POST" });
        },
        onError: (error) => {
            setMessage(error.message);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["current-user"] });
            resetSignInState();
            navigate("/drugs");
        }
    });

    const signOut = useMutation({
        mutationFn: async () => {
            const endpoint = "/api/v1/auths/sign-out";
            await api.request(endpoint, { method: "POST" });
        },
        onError: (error) => {
            setMessage(error.message);
        },
        onSuccess: () => {
            resetSignInState();
            resetSignUpState();
        }
    });

    const signUp = useMutation({
        mutationFn: async () => {
            const data = JSON.stringify({ 
                role: signedUpRole,
                email: signedUpEmail,
                password: signedUpPassword,
                address: signedUpAddress,
                gender: signedUpGender,
                phone: signedUpPhone,
                username: signedUpName 
            });

            const endpoint = "/api/v1/auths/sign-up";

            await api.request<ISignUp>(endpoint, { body: data, method: "POST" });
        },
        onError: (error) => {
            setMessage(error.message);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["current-user"] });
            resetSignUpState();
        }
    });
    
    const showcurrentUser = useQuery({
        queryFn: async () => {
            const currentUser = await api.request<IUser>("/api/v1/users/me", { method: "GET" });
            return currentUser.data;
        },
        queryKey: ["current-user"],
        retry: false
    });

    const isProcessing = [signIn, signOut, signUp].some((flag) => flag.isPending);

    return {
        isProcessing, signIn, signOut, signUp, showcurrentUser
    }
}