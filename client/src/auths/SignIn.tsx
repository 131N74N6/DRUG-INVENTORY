import { UserCircle2 } from "lucide-react";
import useAuthService from "./useAuthService";
import useAuthStore from "./useAuthStore";
import cn from "../cores/cn_core";

export default function SignIn() {
    const auth = useAuthService();

    const signedInEmail = useAuthStore((state) => state.signedInEmail);
    const setSignedInEmail = useAuthStore((state) => state.setSignedInEmail);

    const signedInPassword = useAuthStore((state) => state.signedInPassword);
    const setSignedInPassword = useAuthStore((state) => state.setSignedInPassword);

    function handleSignIn(event: React.SubmitEvent) {
        event.preventDefault();
        auth.signIn.mutate();
    }

    return (
        <section className="flex justify-center items-center bg-blue-950 h-screen">
            <form className="flex flex-col gap-4 w-79" onSubmit={handleSignIn}>
                <div className="text-white flex justify-center"><UserCircle2 size={60}/></div>
                <div className="font-mono text-white text-center text-3xl">HELLO</div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-white" htmlFor="email">EMAIL</label>
                    <input 
                        className="border-b p-2 border-b-white text-white font-mono outline-0"
                        id="email"
                        onChange={(event) => setSignedInEmail(event.target.value)}
                        type="email"
                        value={signedInEmail}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-white" htmlFor="password">PASSWORD</label>
                    <input 
                        className="border-b p-2 border-b-white text-white font-mono outline-0"
                        id="password"
                        onChange={(event) => setSignedInPassword(event.target.value)}
                        type="password"
                        value={signedInPassword}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <button
                        className={cn(
                            "bg-white hover:bg-gray-200 transition-colors p-2 rounded-2xl", 
                            "text-black font-mono cursor-pointer disabled:cursor-not-allowed"
                        )}
                        disabled={auth.isProcessing}
                        type="submit"
                    >
                        Sign In
                    </button>
                </div>
            </form>
        </section>
    );
}