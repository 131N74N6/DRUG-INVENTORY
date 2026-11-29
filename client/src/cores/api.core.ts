import { ApiError } from "./api.model";
import type { ApiResponse } from "./api.model";

class Api {
    async request<S>(endpoint: string, options: RequestInit) {
        const request = await fetch(`${import.meta.env.VITE_BASE_API_URL}${endpoint}`, {
            credentials: "include",
            headers: { "Content-Type": "application/json", ...options.headers },
            ...options
        });

        return this.responseHandler<S>(request);
    }

    private async responseHandler<A>(response: Response) {
        let result: ApiResponse<A>;
    
        try {
            result = await response.json();
        } catch (error: any) {
            throw new ApiError(response.ok ? "Failed to give response" : "internal server error");
        }
    
        if (!response.ok) throw new ApiError(result.message || "Internal server error");
    
        return result;
    }

    async upload<EX>(endpoint: string, form_data: FormData, upload_method: string) {
        const request = await fetch(`${import.meta.env.VITE_BASE_API_URL}${endpoint}`, {
            body: form_data,
            credentials: "include",
            method: upload_method
        });

        return this.responseHandler<EX>(request);
    }
}

const api = new Api();

export default api;