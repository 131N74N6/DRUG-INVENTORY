import Aside from "../navbar/Aside";
import Header from "../navbar/Header";
import useAuthService from "./useAuthService";

export default function Me() {
    const auth = useAuthService();
    const currentRole = auth.showcurrentUser.data ? auth.showcurrentUser.data.role : "-";

    return (
        <section className="flex flex-col md:flex-row h-screen z-10 relative">
            <Aside role={currentRole}/>
            <Header role={currentRole}/>
            <main className="flex flex-col gap-2 p-2 overflow-y-auto h-full w-full md:w-3/4"></main>
        </section>
    );
}