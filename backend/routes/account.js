import { Router } from "express";
import auth from "./../middleware/auth.js";
import { User, Account } from "./../db.js";
import { z } from "zod";
import mongoose from "mongoose";
const router = Router();

const transferSchema = z.object({
    to: z.string(),
    amount: z.number().positive()
});

router.get("/balance", auth, async (req, res) => {
    try {
        const user = await User.findOne({
            username: req.username
        });

        const account = await Account.findOne({
            userId: user._id
        });

        return res.status(200).json({
            balance: account.balance
        });
    } catch (e) {
        return res.status(400).json({
            message: "cannot fetch balance",
            error: e

        });

    };

});


router.post("/transfer", auth, async (req, res) => {

    const result = transferSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            message: "invalid credentials"
        });
    };

    const { to, amount } = result.data;

    //creating session and transaction
    const session = await mongoose.startSession();
    session.startTransaction();

    try {

        const sender = await User.findOne({
            username: req.username
        }).session(session);

        if (!sender) {
            await session.abortTransaction();
            return res.status(404).json({
                message: "Sender not found"
            });
        }

        const senderAccount = await Account.findOne({
            userId: sender._id
        }).session(session);

        if (!senderAccount) {
            await session.abortTransaction();
            return res.status(404).json({
                message: "Sender account not found"
            });
        }

        if (senderAccount.balance < amount) {
            await session.abortTransaction();
            return res.status(400).json({
                message: "insufficient balance"
            });
        };

        const receiver = await User.findOne({
            username: to
        }).session(session);

        if (!receiver) {
            await session.abortTransaction();
            return res.status(400).json({
                message: "Invalid account"
            })
        };

        const receiverAccount = await Account.findOne({
            userId: receiver._id
        }).session(session);

        if (!receiverAccount) {
            await session.abortTransaction();
            return res.status(400).json({
                message: "invalid account"
            })
        };

        await receiverAccount.updateOne({
            userId: receiver._id
        }, {
            $inc: {
                balance: amount
            }

        },{session});

        await senderAccount.updateOne({
            userId: sender._id
        }, {
            $inc: {
                balance: -amount
            }

        },{session});


        await session.commitTransaction();

        return res.status(200).json({
            message: "transfer successful"

        });

    } catch (e) {
        await session.abortTransaction();
        return res.status(500).json({
            message: "Transfer failed"
        });

    } finally {
        await session.endSession();
    }

})



export default router;
