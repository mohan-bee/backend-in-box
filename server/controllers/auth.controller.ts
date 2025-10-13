require("dotenv").config()
const {pool: poolAuth} = require("../config/connection")
const bcrypt = require("bcryptjs")

interface user{
    id: number,
    email: string,
    password: string,
    created_at: Date,
    updated_at: Date
}

// Check if user exists
poolAuth.query(`
    CREATE TABLE IF NOT EXISTS users(
	id SERIAL PRIMARY KEY,
	name VARCHAR(100),
	email VARCHAR(100) NOT NULL,
	password VARCHAR(100) NOT NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	updatad_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
    `)



export const ifUserExists = async (req:any,res:any) => {
    const {email} = req.body
    const data = await poolAuth.query(`
        SELECT email FROM users WHERE email = $1;
        `, [email])
    if (data.rowCount == 0){
        return res.code(400).send({isExists:  false})
    }
    return res.code(200).send({isExists:  true})
}


export const register = async (req: any, res : any) => {
   try {
     const {name, email, password} = req.body
    const hashedPassword = await bcrypt.hash(password, 10)
    const data = await poolAuth.query(`
    INSERT INTO users(id, name, email, password) values($1, $2, $3, $4) RETURNING id, name, email
    `, [4, name, email, hashedPassword])
    console.log(data)
    return res.code(201).send({
            message: 'User registered successfully',
            user: data.rows[0]
        })
   } catch (error: any) {
    return res.send({error, desc:error.message})
   }
}