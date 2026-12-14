export interface INavbar {
    is_processing?: boolean;
    role: string;
}

export interface NavbarState {
    isNavbarAppear: boolean;
    resetNavbarState: () => void;
    setIsNavbarAppear: (isNavbarAppear: boolean) => void;
}