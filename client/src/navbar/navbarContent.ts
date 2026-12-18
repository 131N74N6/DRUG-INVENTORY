import { Banknote, Pill, ShoppingCart, User, UserCircle } from "lucide-react";

export const adminNavbar = [
    { icon: UserCircle, label: "Me", path: "/user/me" },
    { icon: Pill, label: "Drugs", path: "/drugs" },
    { icon: Banknote, label: "Transactions", path: "/transactions" },
    { icon: User, label: "Users", path: "/user" },
];

export const cashierNavbar = [
    { icon: Pill, label: "Drugs", path: "/drugs" },
    { icon: ShoppingCart, label: "Cart", path: "/cart" },
    { icon: Banknote, label: "Transactions", path: "/transactions" },
    { icon: UserCircle, label: "Me", path: "/user/me" }
];

export const pharmacistNavbar = [
    { icon: Pill, label: "Drugs", path: "/drugs" },
    { icon: UserCircle, label: "Me", path: "/user/me" }
];