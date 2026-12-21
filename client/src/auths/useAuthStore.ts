import { create, type StateCreator } from "zustand";
import type { AuthState, SignInState, SignUpState } from "./auth_model";

const signInStore: StateCreator<SignInState> = (set) => ({
    signedInEmail: "",
    setSignedInEmail: (signedInEmail: string) => set({ signedInEmail }),

    signedInPassword: "",
    setSignedInPassword: (signedInPassword: string) => set({ signedInPassword }),

    resetSignInState: () => set({
        signedInEmail: "", 
        signedInPassword: ""
    })
});

const signUpStore: StateCreator<SignUpState> = (set) => ({
    signedUpAddress: "",
    setSignedUpAddress: (signedUpAddress: string) => set({ signedUpAddress }),

    signedUpEmail: "",
    setSignedUpEmail: (signedUpEmail: string) => set({ signedUpEmail }),

    signedUpGender: "",
    setSignedUpGender: (signedUpGender: string) => set({ signedUpGender }),

    signedUpPassword: "",
    setSignedUpPassword: (signedUpPassword: string) => set({ signedUpPassword }),

    signedUpName: "",
    setSignedUpName: (signedUpName: string) => set({ signedUpName }),

    signedUpPhone: "",
    setSignedUpPhone: (signedUpPhone: string) => set({ signedUpPhone }),

    signedUpRole: "",
    setSignedUpRole: (signedUpRole: string) => set({ signedUpRole }),

    resetSignUpState: () => set({
        signedUpAddress: "",
        signedUpEmail: "", 
        signedUpGender: "",
        signedUpName: "",
        signedUpPassword: "",
        signedUpRole: "",
        signedUpPhone: ""
    })
});

const useAuthStore = create<AuthState>()((...state) => ({
    ...signInStore(...state),
    ...signUpStore(...state)
}));

export default useAuthStore;