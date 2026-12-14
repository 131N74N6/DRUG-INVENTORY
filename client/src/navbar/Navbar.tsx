import { useNavigate } from "react-router-dom";
import type { INavbar } from "./navbarModel";
import { Banknote, Pill, ShoppingCart, User, UserCircle } from "lucide-react";

const adminNavbar = [
    { icon: UserCircle, label: "Me", path: "/user/me" },
    { icon: Pill, label: "Drugs", path: "/drugs" },
    { icon: Banknote, label: "Transactions", path: "/transactions" },
    { icon: User, label: "Users", path: "/user" },
];

const cashierNavbar = [
    { icon: Pill, label: "Drugs", path: "/drugs" },
    { icon: ShoppingCart, label: "Cart", path: "/cart" },
    { icon: Banknote, label: "Transactions", path: "/transactions" },
    { icon: UserCircle, label: "Me", path: "/user/me" }
];

const pharmacistNavbar = [
    { icon: Pill, label: "Drugs", path: "/drugs" },
    { icon: UserCircle, label: "Me", path: "/user/me" }
];

export default function Navbar(props?: INavbar) {
    const navigate = useNavigate();

    return (
        <aside className="bg-blue-900">
            {props?.role === "admin" ? adminNavbar.map((admin) => {
                const Icon = admin.icon;
                return (
                    <button
                        className="disabled:cursor-not-allowed cursor-pointer text-white font-medium p-2"
                        disabled={props?.is_processing}
                        onChange={() => navigate(admin.path)}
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
                        onChange={() => navigate(cashier.path)}
                    >
                        <Icon size={22}/>
                        {cashier.label}
                    </button>
                )}
            ) : pharmacistNavbar.map((pharmacist) => {
                const Icon = pharmacist.icon;
                return (
                    <button
                        className="disabled:cursor-not-allowed cursor-pointer text-white font-medium p-2"
                        disabled={props?.is_processing}
                        onChange={() => navigate(pharmacist.path)}
                    >
                        <Icon size={22}/>
                        {pharmacist.label}
                    </button>
                )}
            )}
        </aside>
    );
}