let users = [];

export function findUserByEmail(email) {
    return users.find(u => u.email == email);
};

export function findUserById(id) {
    return users.find(u => u.id == id);
};

export function findUserByToken(token) {
    return users.find(u => u.token == token);
}

export function createUser(email, password){
    const newUser = {
        id: crypto.randomUUID(),
        email: email,
        password: password
    };
    users.push(newUser);
    return newUser;
};