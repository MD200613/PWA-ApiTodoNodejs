import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Unauthorized } from "../errors/Unauthorized";
import { UserRepository } from "../repositories/user.repository";

export const AppIdClientIdMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const appId = req.headers["APP_ID"];
    const clientId = req.headers["CLIENT_ID"];

    if (!appId || !clientId)
            throw new Unauthorized("AppId ou ClientId manquant");
    
    if (appId !== process.env.MY_APP_ID || clientId !== process.env.MY_CLIENT_ID)
            throw new Unauthorized("ClientId ou AppId invalide");

    next();
}