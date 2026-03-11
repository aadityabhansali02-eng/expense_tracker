import mongodb from "mongoose"

const userSchema = mongodb.Schema({
    firstname: {
        required: true,
        type: String
    },
    email: {
        required: true,
        type: String,
        unique: true

    },
    password: {
        required: true,
        type: String,

    },
    refreshtoken: { type: String, default: null },
    income: {
        type: Number,
        required: true,
        default: 0
    }
})
const user = mongodb.model("user", userSchema)
export { user }