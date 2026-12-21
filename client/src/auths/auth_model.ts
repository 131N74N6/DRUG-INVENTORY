import type { ReactNode } from "react";

export type AuthState = SignInState & SignUpState;

export type IProtectedRoute = {
    children: ReactNode;
    roles?: string[];
}

export type ISignIn = {
    email: string;
    password: string;
}

export type ISignUp = {
    role: string;
    email: string;
    password: string;
    address: string;
    gender: string;
    phone: string;
    username: string;
}

export type SignInState = {
    signedInEmail: string;
    setSignedInEmail: (signedInEmail: string) => void;

    signedInPassword: string;
    setSignedInPassword: (signedInPassword: string) => void;

    resetSignInState: () => void;
}

export type SignUpState = {
    signedUpAddress: string;
    setSignedUpAddress: (signedUpAddress: string) => void;

    signedUpEmail: string;
    setSignedUpEmail: (email: string) => void;

    signedUpGender: string;
    setSignedUpGender: (gender: string) => void;

    signedUpName: string;
    setSignedUpName: (name: string) => void;
    
    signedUpPassword: string;
    setSignedUpPassword: (password: string) => void;

    signedUpPhone: string;
    setSignedUpPhone: (phone: string) => void;

    signedUpRole: string;
    setSignedUpRole: (role: string) => void;

    resetSignUpState: () => void;
}