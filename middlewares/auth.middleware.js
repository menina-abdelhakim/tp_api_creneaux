import { findUserByToken } from "../models/user.model.js";

export function withAuth(req, res, next) {
    const token = req.headers["x-token"];

    if (!token) {
        return res.status(401).json({
            message: "Jeton manquant"
        });
    }

    const user = findUserByToken(token);

    if (!user) {
        return res.status(403).json({
            message: "Accès non autorisé : jeton invalide"
        });
    }

    next();
}
