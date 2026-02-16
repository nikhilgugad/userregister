import express from 'express';
import connectDB from './db.js';
import User  from './user.model.js';
import bcrypt from 'bcrypt'

const app = express()

app.use(express.json())
connectDB()


app.post('/api/users', async (req, res) => {
    try {
        const {name, email, password, mobile} = req.body;

        if(!(name || email || password || mobile)){
            return res.status(501).json({message: "all fields are required"})
        }
       const exist =  await User.findOne({
            email: email
        })

        if(exist){
            return res.status(400).json({"message": "User already Exists"})
        }

        if(!email.includes("@")){
            return res.status(400).json({"message" : "invalid email format"})
        }
        if(mobile.length != 10){
            return res.status(400).json({"message" : "mobile number should be of 10 digits"})
        }

        const hashedPass = await bcrypt.hash(password, 10)

        const user = await User.create({
            name: name,
            email: email,
            password: hashedPass,
            mobile: mobile
        })
        res.status(201).json(user)
        

    } catch (err) {
        res.send(err)
    }
})

export default app;

