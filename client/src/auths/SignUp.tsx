import cn from "../cores/cn_core";
import Aside from "../navbar/Aside"
import Header from "../navbar/Header"
import useAuthService from "./useAuthService";
import useAuthStore from "./useAuthStore";

export default function SignUp() {
    const auth = useAuthService();

    const signedUpAddress = useAuthStore((state) => state.signedUpAddress);
    const setSignedUpAddress = useAuthStore((state) => state.setSignedUpAddress);

    const signedUpEmail = useAuthStore((state) => state.signedUpEmail);
    const setSignedUpEmail = useAuthStore((state) => state.setSignedUpEmail);

    const signedUpGender = useAuthStore((state) => state.signedUpGender);
    const setSignedUpGender = useAuthStore((state) => state.setSignedUpGender);
    
    const signedUpName = useAuthStore((state) => state.signedUpName);
    const setSignedUpName = useAuthStore((state) => state.setSignedUpName);

    const signedUpPassword = useAuthStore((state) => state.signedUpPassword);
    const setSignedUpPassword = useAuthStore((state) => state.setSignedUpPassword);

    const signedUpPhone = useAuthStore((state) => state.signedUpPhone);
    const setSignedUpPhone = useAuthStore((state) => state.setSignedUpPhone);

    const signedUpRole = useAuthStore((state) => state.signedUpRole);
    const setSignedUpRole = useAuthStore((state) => state.setSignedUpRole);

    function chooseGender(event: React.ChangeEvent<HTMLSelectElement>) {
        setSignedUpGender(event.target.value);
    }

    function signUpButton(event: React.SubmitEvent) {
        event.preventDefault();
        auth.signUp.mutate();
    }

    return (
        <section className="flex md:flex-row flex-col h-screen z-10 relative">
            <Header role="admin"/>
            <Aside role="admin"/>
            <form className="flex bg-[#F8FAFC] flex-col w-full md:w-3/4 gap-3.5 p-2 h-full overflow-y-auto" onSubmit={signUpButton}>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="address">ADDRESS</label>
                    <input 
                        className="border-b p-2 border-b-gray-800 text-gray-800 font-mono outline-0"
                        id="address"
                        onChange={(event) => setSignedUpAddress(event.target.value)}
                        type="text"
                        value={signedUpAddress}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="email">EMAIL</label>
                    <input 
                        className="border-b p-2 border-b-gray-800 text-gray-800 font-mono outline-0"
                        id="email"
                        onChange={(event) => setSignedUpEmail(event.target.value)}
                        type="email"
                        value={signedUpEmail}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="gender">GENDER</label>
                    <select 
                        className="bg-white outline-0 border-b border-gray-800 text-gray-800 font-mono" 
                        id="gender"
                        onChange={chooseGender}
                        value={signedUpGender} 
                    >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="username">USERNAME</label>
                    <input 
                        className="border-b p-2 border-b-gray-800 text-gray-800 font-mono outline-0"
                        id="username"
                        onChange={(event) => setSignedUpName(event.target.value)}
                        type="text"
                        value={signedUpName}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="password">PASSWORD</label>
                    <input 
                        className="border-b p-2 border-b-gray-800 text-gray-800 font-mono outline-0"
                        id="password"
                        onChange={(event) => setSignedUpPassword(event.target.value)}
                        type="password"
                        value={signedUpPassword}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="phone">PHONE</label>
                    <input 
                        className="border-b p-2 border-b-gray-800 text-gray-800 font-mono outline-0"
                        id="phone"
                        onChange={(event) => setSignedUpPhone(event.target.value)}
                        type="text"
                        value={signedUpPhone}
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-mono text-gray-800" htmlFor="role">PASSWORD</label>
                    <input 
                        className="border-b p-2 border-b-gray-800 text-gray-800 font-mono outline-0"
                        id="role"
                        onChange={(event) => setSignedUpRole(event.target.value)}
                        type="text"
                        value={signedUpRole}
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
                        Add Employe
                    </button>
                </div>
            </form>
        </section>
    );
}