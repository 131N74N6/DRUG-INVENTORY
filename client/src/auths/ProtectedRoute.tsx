import useAuthService from "./useAuthService";
import Loading from "./Loading";
import { Navigate } from "react-router-dom";
import type { IProtectedRoute } from "./authModel";

export default function ProtectedRoute(props: IProtectedRoute) {
    const auth = useAuthService();

    if (auth.showcurrentUser.isLoading || !auth.showcurrentUser.data) {
        return (
            <div className="flex justify-center h-screen items-center">
                <Loading/>
            </div>
        );
    }

    if (props.roles  && !props.roles.includes(auth.showcurrentUser.data.role)) {
        return <Navigate to={"/sign-in"} replace/>
    }

    return <>{props.children}</>
}