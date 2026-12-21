export type ApiResponse<A = unknown> = {
    data?: A;
    message?: string;
}

export class ApiError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "ApiError";
    }
}