import z from "zod"
const loginSchema = z.object({
    email: z.email({ message: "invalid email" }).trim().toLowerCase(),
    password: z.string({ message: "password should be string type" }).min(8, { message: "password should be minimum 8 characters" }).max(50, { message: "password shouldn't exceed 50 characters" }).trim()
})
const registerSchema = loginSchema.extend({
    firstname: z.string({ message: "name must be a string type" }).min(2, { message: "name cannot be shorter than 2 letters" }).max(50, { message: "name cannot exceed 50 characters" }).trim().toLowerCase()
})


export { loginSchema, registerSchema }