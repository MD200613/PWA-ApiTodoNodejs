import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Unauthorized } from "../errors/Unauthorized";
import { UserRepository } from "../repositories/user.repository";

export const AppIdClientIdMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const appId = req.headers["x-app-id"];
    const clientId = req.headers["x-client-id"];

    console.log(req.headers["x-app_id"]);
    
    console.log(req.headers["x-client_id"]);

    console.log(process.env.MY_CLIENT_ID);

    console.log(process.env.MY_APP_ID);

    if (appId !== process.env.MY_APP_ID || clientId !== process.env.MY_CLIENT_ID)
            throw new Unauthorized("ClientId ou AppId invalide");

    next();
}