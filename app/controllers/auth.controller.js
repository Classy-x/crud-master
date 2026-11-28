const client = require("../config/db.config");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res)=>{
    try{
        const {name, email, password, role} = req.body;

        const checkUser = `select * from users where email=$1`
        const findUser = await client.query(checkUser,[email]);
        if(findUser?.rows?.length ){
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const query = `insert into users(name, email, password, role)
                    values($1, $2, $3, $4)
                    RETURNING *`

        const result = await client.query(query, [name, email, hashedPassword, role]);
        
        res.status(200).json({
            message : "user registered successfully",
            user : result.rows[0]
        })
    }catch{
        res.status(500).json({
            message : "internal server error"
        })
    }       
}

exports.login = async (req, res)=>{
    try{
        const { email, password } = req.body;
        const result = await client.query(
            "SELECT * FROM users WHERE email=$1",
            [email]
        );
        if(result.rows.length === 0){
            return res.status(401).json({
                message: "Invalid Email"
            });
        }
        const user = result.rows[0];
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
        
        if(!isMatch){
            return res.status(401).json({
                message: "Invalid Password"
            });
        }   

        const token = jwt.sign({
            id:user.id,
            email:user.email,
            role:user.role
        },process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES_IN
        })
        res.json({
            message : "user logged in succefully",
            token : token
        })
        
    }catch{
        res.status(500).json({
            message : "Internal Server Error"
        })
    }
}