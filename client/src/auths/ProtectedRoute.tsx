import useAuthService from "./useAuthService";
import type { IProtectedRoute } from "./authModel";

export default function ProtectedRoute(props: IProtectedRoute) {
    const auth = useAuthService();

    if (auth.)
}