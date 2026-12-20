import { collection } from "../mongodb/mongodb.service";
import { TUser } from "../users/user.model";
import { TAuth } from "./auth.model";

class AuthRepository {
    private users = collection<TUser["data"]>("users");

    async addUser(props: TAuth["signUp"]) {
        await this.users.insertOne({
            address: props.address.trim(),
            created_at: new Date(),
            email: props.email.trim(),
            gender: props.gender.trim(),
            image: "-",
            image_filename: "-",
            image_filetype: "-",
            image_public_id: "-",
            image_resource_type: "-",
            password: props.password.trim(),
            phone: props.phone.trim(),
            role: props.role.trim(),
            updated_at: new Date(),
            username: props.username.trim()
        });
    }

    async findUserByEmail(email: string) {
        return await this.users.findOne({ email: email.trim() });
    }

    async findUserByUsername(username: string) {
        return await this.users.findOne({ username: username.trim() });
    }
}

const authRepository = new AuthRepository();

export default authRepository;