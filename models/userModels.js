let db;

export const setDB = (connection) =>{
    db = connection;
};

export const createUsers = async ({ name, email, password })=>{
    if(!db) throw new Error("DB not initialized");

    const [result] = await db.query(
        "INSERT INTO user4 (name, email, password) VALUES (?,?,?)", [name, email, password]);
        return result.insertId;
};

export const getUserByEmail = async (email)=>{

    if(!db) throw new Error("DB not initialized")
    const [rows] = await db.query(
        "SELECT * FROM user4 WHERE email = ?", [email]
    );
    return rows.length ? rows[0] : null;
};

// get user by ID
export const getUserById = async(id)=>{
    if(!db) throw new Error("DB not initialized")
    const [rows] = await db.query(
        "SELECT * FROM user4 WHERE id = ?", [id]
    );
    return rows.length ? rows[0]: null;
};

// get all users

export const getAllUsers = async ()=>{
    if(!db) throw new Error("DB is not initialized");

    const [rows] = await db.query(
        "SELECT * FROM user4"
    )
    return rows;
};
