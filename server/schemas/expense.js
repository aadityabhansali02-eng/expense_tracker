import z from "zod"
import { expenseCategories, incomeCategories } from "../categories.js"
const expenseschema = z.object({

    note: z.string().trim().max(100, { message: "note cannot be larger than 100 characters" }),
    category: z.enum([...incomeCategories, ...expenseCategories]),
    amount: z.coerce.number().positive({ message: "number should be positive" }),
    type: z.enum(["income", "expense"])

}).refine(data => {
    if (data.type === "income") return incomeCategories.includes(data.category)
    if (data.type === "expense") return expenseCategories.includes(data.category)
    return false
}, { message: "the selected category does not have that option" })

const viewtransactionsschema = z.object({
    type: z.enum(["income", "expense", ""])
    , category: z.enum([...incomeCategories, ...expenseCategories, ""]),
    page: z.coerce.number({ message: "must be a number" }).int().min(1, { message: "page number is invalid" }).default(1),
    limit: z.coerce.number({ message: "must be a number" }).int().min(1, { message: "atleast more than one transaction should be shown on page" }).max(50, { message: "not more than 50 transactions can be shown on each page" }).default(10),
    search: z.string({ message: "invalid type" }).max(100, { message: "search cannot be longer than 100 characters" }).default("")

}).refine(data => {

    if (!data.type && !data.category) return true

    if (data.type === "income" && data.category === "") return true
    if (data.type === "expense" && data.category === "") return true

    if (data.type === "income") return incomeCategories.includes(data.category)

    if (data.type === "expense") return expenseCategories.includes(data.category)

    return false

}, { message: "invalid category for selected type" })



export { expenseschema, viewtransactionsschema }
