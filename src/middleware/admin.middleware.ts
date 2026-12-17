import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Unauthorized } from "../errors/Unauthorized";
import { UserRepository } from "../repositories/user.repository";

export const AdminMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const userRepository = new UserRepository();
    const token = req.cookies?.jwt;

    const payload = jwt.verify(token, process.env.JWT_SECRET || "abc") as {
        role: string;
    }

    const adminRole = "d3b07384-d113-4374-a434-ec269c73562b";

    if (payload.role != adminRole)
        throw new Unauthorized("Vous n'avez pas les privilèges nécessaires" + payload.role);
    
    next();
}