import { expense } from "../models/expense.js"
import { user } from "../models/user.js"
import z from "zod"
import { expenseschema, viewtransactionsschema } from "../schemas/expense.js"
import { $ZodType } from "zod/v4/core";
import mongoose from "mongoose"
async function expensetaker(req, res) {
    const datas = req.body;
    const userid = req.user.userid

    const zodresponse = expenseschema.safeParse(datas)
    const { success, error, data } = zodresponse;

    if (!success) {
        return res.status(400).json({ message: error.issues[0].message })
    }

    try {
        const response = await expense.create({
            note: data.note,
            category: data.category,
            amount: data.amount,
            type: data.type,
            user: userid
        })

        return res.status(201).json({
            message: "Expense added",
            data: response
        })

    } catch (err) {
        console.error(err)
        return res.status(500).json({ message: "Server error" })
    }
}

async function expensefinder(req, res) {
    try {

        const userid = req.user.userid
        const response = viewtransactionsschema.safeParse(req.query)
        const { success, error, data } = response;
        if (!success) {
            return res.status(400).json({ message: error.issues[0].message })
        }
        const filter = { user: new mongoose.Types.ObjectId(userid) }
        const { page, limit, type, category, search } = data
        if (type && type != "") filter.type = type
        if (category && category != "") filter.category = category
        const safesearch = search && search.trim() !== "" ? search : ".*"

        const datas = await expense
            .aggregate([{
                $match: filter
            }, {
                $addFields: {
                    relevance: {
                        $add: [

                            {
                                $cond: [
                                    {
                                        $regexMatch: {
                                            input: "$type",
                                            regex: safesearch,
                                            options: "i"
                                        }
                                    },
                                    5,
                                    0
                                ]
                            },

                            {
                                $cond: [
                                    {
                                        $regexMatch: {
                                            input: "$category",
                                            regex: safesearch,
                                            options: "i"
                                        }
                                    },
                                    3,
                                    0
                                ]
                            },

                            {
                                $cond: [
                                    {
                                        $regexMatch: {
                                            input: "$note",
                                            regex: safesearch,
                                            options: "i"
                                        }
                                    },
                                    1,
                                    0
                                ]
                            }

                        ]
                    }
                }
            }
                , {
                $match: {
                    relevance: { $gt: 0 }
                }
            }, {
                $sort: { relevance: -1, createdAt: -1 }
            }, {
                $skip: (page - 1) * limit
            }, {
                $limit: limit
            }
            ])
        console.log(datas)
        console.log(safesearch)
        res.status(200).json(datas)
    } catch (err) {
        console.error(err)
        return res.status(500).json({ message: "server error" })
    }
}
async function statcardexpensefinder(req, res) {
    try {
        const userid = new mongoose.Types.ObjectId(req.user.userid);
        const response = await user.find({ _id: userid });
        const setincome = response[0].income;
        const data = await expense.aggregate([{ $match: { user: userid } }, {
            $sort: { amount: -1 }
        }, {
            $group: {
                _id: "$type",
                totalamount: { $sum: "$amount" },
                maxamount: { $max: "$amount" },
                maxexpensecategory: { $first: "$category" },
            }
        }
        ])
        const incomedata = data.find(d => d._id === "income");
        const expensedata = data.find(d => d._id === "expense")
        const totalincome = setincome + (incomedata?.totalamount || 0);
        const maxexpense = expensedata?.maxamount || 0;
        const balance = totalincome - (expensedata?.totalamount || 0);
        const maxexpensecategory = (expensedata?.maxexpensecategory || null);
        res.status(200).json({ totalincome: totalincome, maxexpense: maxexpense, maxexpensecategory: maxexpensecategory, balance: balance })
    }
    catch (err) {
        console.error(err)
        res.status(500).json({ message: "internal server error" })
    }
}
async function deletehandler(req, res) {
    const id = req.params.id
    const userid = req.user.userid;
    try {
        const deleted = await expense.deleteOne({ user: userid, _id: id })
        if (deleted.deletedCount === 0) return res.status(404).json({ message: "Transaction not found" })
        return res.status(200).json({ message: "successfully deleted" })
    }
    catch (err) {
        res.status(500).json({ message: "internal server error" })
    }

}
export { expensetaker, expensefinder, statcardexpensefinder, deletehandler }