import bcrypt from "bcryptjs";
class AuthService {
    static registerUser = async (username, email, password) => {
        const hashPassword = bcrypt.hash(password, 10);
    };
}
