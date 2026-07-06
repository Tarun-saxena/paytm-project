import { Router } from "express";
import { z } from "zod";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import {User,Account} from "./../db.js"
import auth from "./../middleware/auth.js"

const router = Router();

const userSignupSchema = z.object({
    username: z.string().min(3).max(30),
    firstName: z.string(),
    lastName: z.string(),
    password: z.string()

});

const userSigninSchema = z.object({
    username: z.string().min(3).max(30),
    password: z.string()
});

const userUpdateSchema = z.object({
    password: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional()
});


router.post("/signup", async (req, res) => {
    try {
        const result = userSignupSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "invalid input "
            })
        };

        const { username, firstName, lastName, password } = result.data;

        const userExists = await User.findOne({
            username: username
        });

        if (userExists) {
            return res.status(411).json({
                message: "user already exists"
            })
        };

        const hashedPassword = await bcrypt.hash(password, 10);

        const userCreated=await User.create({
            username: username,
            firstName: firstName,
            lastName: lastName,
            password: hashedPassword
        });

        const balance =Math.floor(Math.random()*10000);

        await Account.create({
            userId:userCreated._id,
            balance:balance
        })

        const token = jwt.sign({
            username: username
        }, process.env.JWT_SECRET);


        return res.status(200).json({
            message: "User created succesfully",
            token: token
        })

    } catch (e) {
        return res.status(400).json({
            message: "cannot create user"
        })

    };
});

router.post("/signin", async (req, res) => {

    try {
        const result = userSigninSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "invalid input "
            })
        };

        const { username, password } = result.data;

        const user = await User.findOne({
            username: username
        })

        if (!user) {
            return res.status(409).json({
                message: "user not found"
            });
        };

        const userExists = await bcrypt.compare(password, user.password);

        if (!userExists) {
            return res.status(401).json({
                message: "worng password"
            });

        };

        const token = jwt.sign({
            username: username
        }, process.env.JWT_SECRET);

        return res.status(200).json({
            token: token
        });

    } catch (e) {
        return res.status(411).json({
            message: "error while loggin in",
            error: e
        })

    };
});

router.put("/", auth,async (req, res) => {
    try {
        const result = userUpdateSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "invalid input type"
            })
        };

        const updatedObject={};

        if(result.data.password){
            const hashedpassowrd=await bcrypt.hash(result.data.password,10);
            updatedObject.password=hashedpassowrd;

        };

        if(result.data.firstName){
            updatedObject.firstName=result.data.firstName;

        };

        if(result.data.lastName){
            updatedObject.lastName=result.data.lastName;

        }

         await User.updateOne({username:req.username},{$set:updatedObject});


        return res.status(200).json({
            message:"updated sucessfully"
        })



    } catch (e) {
        return res.status(400).json({
            message:"Error while updating information"
        })

    }


});

router.get("/all",auth,async(req,res)=>{
    try{
        const response=await User.find({
            username:{$ne :req.username}
        }).select("username firstName lastName");

        return res.status(200).json({
            users:response,
        })


    } catch(e){
        return res.status(400).json({
            message: "error while fetching users",
            error: e
        })

    };

});


router.get("/me",auth,async(req,res)=>{
    try{
        const user = await User.findOne({
        username: req.username
    }).select("username firstName lastName");

    return res.json(user);
    } catch(e){
        return res.status(400).json({
            message: "error while fetching users",
            error: e
        })

    };

});



export default router;
