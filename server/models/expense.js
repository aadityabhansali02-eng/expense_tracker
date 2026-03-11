import mongoose from "mongoose"
const { Schema } = mongoose

const expenseschema = mongoose.Schema({
    note: {
        type: String
    },
    type: {
        type: String,
        required: true,
        enum: ['income', 'expense']
    },
    category: {
        type: String,
        required: true,
        enum: [
            // expense categories
            'Housing', 'Groceries', 'Utilities', 'Transport', 'Health',
            'Dining Out', 'Entertainment', 'Shopping', 'Subscriptions',
            'Education', 'Travel', 'Fitness', 'Family', 'Gifts', 'Miscellaneous',
            // income categories
            'Salary', 'Freelance', 'Business', 'Investments', 'Rental Income',
            'Bonus', 'Gift', 'Refund', 'Side Hustle', 'Other Income'
        ]
    },
    amount: {
        type: Number,
        required: true

    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true


    }
}, {
    timestamps: true
}
)


const expense = mongoose.model("expense", expenseschema);
export { expense }