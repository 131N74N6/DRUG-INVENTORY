import { Menu } from "lucide-react";
import type { INavbar } from "./navbarModel";
import useNavbarStore from "./useNavbarStore";
import cn from "../cores/cn.core";
import { adminNavbar, cashierNavbar, pharmacistNavbar } from "./navbarContent";
import { useNavigate } from "react-router-dom";
import useAuthService from "../auths/useAuthService";
import { Power } from "lucide-react";

export default function Header(props?: INavbar) {
    const navigate = useNavigate();
    const isNavbarAppear = useNavbarStore((state) => state.isNavbarAppear);
    const setIsNavbarAppear = useNavbarStore((state) => state.setIsNavbarAppear);

    const auth = useAuthService();

    function handleNavbarAppear() {
        setIsNavbarAppear(!isNavbarAppear);
    }

    return (
        <>
            <header className="bg-blue-900 md:hidden flex p-2.5">
                <button
                    className="text-white cursor-pointer disabled:cursor-not-allowed font-medium"
                    disabled={props?.is_processing}
                    onClick={handleNavbarAppear}
                >
                    <Menu size={22}/>
                </button>
            </header>
            {isNavbarAppear ? (
                <div className="cursor-pointer fixed inset-0 z-20 md:hidden" onClick={handleNavbarAppear}></div>
            ) : null}
            <aside
                className={cn(
                    "flex gap-2 flex-col p-2.5 h-full md:hidden w-3/4 top-0 left-0 z-30",
                    "transition-transform duration-300 ease-in-out max-w-3xs",
                    `${isNavbarAppear ? "translate-x-0" : "-translate-x-full"}`,
                )}
            >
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
        </>
    );
}