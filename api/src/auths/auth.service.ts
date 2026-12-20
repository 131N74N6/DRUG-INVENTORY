import { DrugStoreApiError } from "../error/error.service";
import { TAuth } from "./auth.model";
import authRepository from "./auth.repository";

class AuthService {
    async signIn(props: TAuth["signIn"]) {
        const userFound = await authRepository.findUserByEmail(props.email);
        if (!userFound) throw new DrugStoreApiError(404, "User not found");

        const isPasswordMatched = await Bun.password.verify(props.password, userFound.password);
        if (!isPasswordMatched) throw new DrugStoreApiError(401, "Invalid credentials");

        return userFound;
    }

    async signUp(props: TAuth["signUp"]) {
        const emailFound = await authRepository.findUserByEmail(props.email);
        if (emailFound) throw new DrugStoreApiError(409, "Email already exists");

        const usernameFound = await authRepository.findUserByUsername(props.username);
        if (usernameFound) throw new DrugStoreApiError(409, "Username already exists");

        const hashedPassword = await Bun.password.hash(props.password, { algorithm: "bcrypt" });
        await authRepository.addUser({ ...props, password: hashedPassword });
    }
}

const authService = new AuthService();

export default authService;