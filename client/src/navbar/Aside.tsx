import { useNavigate } from "react-router-dom";
import type { INavbar } from "./navbarModel";
import { adminNavbar, cashierNavbar, pharmacistNavbar } from "./navbarContent";
import { Power } from "lucide-react";

export default function Aside(props?: INavbar) {
    const navigate = useNavigate();
    const auth = useAuthService();

    return (
        <aside className="bg-blue-900 md:w-1/4 hidden md:flex flex-col gap-2 p-2.5">
            <button
                className="disabled:cursor-not-allowed cursor-pointer text-white font-medium p-2"
                disabled={props?.is_processing}
                onClick={() => auth.signOut.mutate()}
            >
                <Power size={22}/>
                Sign Out
            </button>
            {props?.role === "admin" ? adminNavbar.map((admin) => {
                const Icon = admin.icon;
                return (
                    <button
                        className="disabled:cursor-not-allowed cursor-pointer text-white font-medium p-2"
                        disabled={props?.is_processing}
                        onClick={() => navigate(admin.path)}
                    >
                        <Icon size={22}/>
                        {admin.label}
                    </button>
                )}
            ) : props?.role === "cashier" ? cashierNavbar.map((cashier) => {
                const Icon = cashier.icon;
                return (
                    <button
                        className="disabled:cursor-not-allowed cursor-pointer text-white font-medium p-2"
                        disabled={props?.is_processing}
                        onClick={() => navigate(cashier.path)}
                    >
                        <Icon size={22}/>
                        {cashier.label}
                    </button>
                )}
            ) : props?.role === "pharmacist" ? pharmacistNavbar.map((pharmacist) => {
                const Icon = pharmacist.icon;
                return (
                    <button
                        className="disabled:cursor-not-allowed cursor-pointer text-white font-medium p-2"
                        disabled={props?.is_processing}
                        onClick={() => navigate(pharmacist.path)}
                    >
                        <Icon size={22}/>
                        {pharmacist.label}
                    </button>
                )}
            ) : null}
        </aside>
    );
}