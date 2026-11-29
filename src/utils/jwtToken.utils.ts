import jwt from "jsonwebtoken";
import { UserResponse } from "../types/user.types";
import { UserController } from "../controllers/user.controller";
import { UserRepository } from "../repositories/user.repository";

export class JwtToken {
    userRepository = new UserRepository();

    generateToken = async (user: UserResponse) => {
        const payload = {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            role: await this.userRepository.findRoleById(user.role)
        };
        const secret = process.env.JWT_SECRET || "une cle secrete";
        const options = {
            expiresIn: "1d" as const,
        };
        return jwt.sign(payload, secret, options);
    };
}