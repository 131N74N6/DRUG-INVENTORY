import useAuthService from "./useAuthService";
import BigCircle from "../loading/BigCircle";
import { Navigate } from "react-router-dom";
import type { IProtectedRoute } from "./auth_model";

export default function ProtectedRoute(props: IProtectedRoute) {
    const auth = useAuthService();

    if (auth.showcurrentUser.isLoading || !auth.showcurrentUser.data || !auth.showcurrentUser.data._id) {
        return (
            <div className="flex justify-center h-screen items-center">
                <BigCircle/>
            </div>
        );
    }

    if (props.roles  && !props.roles.includes(auth.showcurrentUser.data.role)) {
        return <Navigate to={"/sign-in"} replace/>
    }

    return <>{props.children}</>
}