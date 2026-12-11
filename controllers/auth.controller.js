import { findUserByEmail, createUser } from "../models/user.model.js";

export function register (req, res){
    const {email, password} = req.body;

    if (!email || !password){
        return res.status(400).json({message: "Email et mot de passe obligatoire"});
    }

    const existingUser = findUserByEmail(email);

    if (existingUser){
        return res.status(409).json({message: "Cet email est déjà utilisé"});
    }

    const newUser = createUser(email, password);
    return res.status(201).json(newUser);
}

export function login(req, res){
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({message: "Email et mot de passe obligatoire"});
    }

    const user = findUserByEmail(email);

    if (!user || user.password != password) {
        return res.status(401).json({message: "Email ou mot de passe incorrect"})
    }

    user.token = crypto.randomUUID();

    return res.status(200).json({
        message: "Connexion réussie",
        token: user.token
    });
}