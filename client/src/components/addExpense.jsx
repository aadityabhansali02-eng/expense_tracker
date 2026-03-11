import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
function AddExpense() {
    const navigate = useNavigate();
    const [error, seterror] = useState("")
    const [tracker, settracker] = useState({
        note: "",
        category: "",
        amount: "",
        type: "expense"
    })

    async function handleSubmit(event) {
        event.preventDefault()
        const data = tracker;

        try {
            await axios.post("http://localhost:3000/expense", data, { withCredentials: true })
            settracker({
                note: "",
                category: "",
                amount: "",
                type: "expense"
            })

        } catch (err) {

            if (err.response?.status === 401) {

                try {
                    await axios.get("http://localhost:3000/auth/refresh", { withCredentials: true })

                    await axios.post("http://localhost:3000/expense", data, { withCredentials: true })
                    settracker({
                        note: "",
                        category: "",
                        amount: "",
                        type: "expense"
                    })

                } catch (err) {
                    navigate("/login")
                }

            } else if (err.response?.status === 400) {
                seterror(err.response.data.message)

            } else {
                seterror("Something went wrong")
            }
        }
    }

    function trackerfunc(event) {
        const { name, value } = event.target;
        settracker({ ...tracker, [name]: value })
    }

    return (
        <section>
            <h1>Add Expense</h1>
            <form onSubmit={handleSubmit}>

                <label>Transaction Type</label>
                <select name="type" onChange={trackerfunc} value={tracker.type}>
                    <option value="expense">💸 Expense</option>
                    <option value="income">💰 Income</option>
                </select>

                <label>Amount</label>
                <input type="number" placeholder="Enter amount" name="amount" onChange={trackerfunc} value={tracker.amount} />

                <label>Category</label>
                {tracker.type === "income" ? (
                    <select name="category" value={tracker.category} onChange={trackerfunc}>
                        <option value="">Select Category</option>
                        <optgroup label="Income">
                            <option value="Salary">💰 Salary</option>
                            <option value="Freelance">💻 Freelance</option>
                            <option value="Business">🏢 Business</option>
                            <option value="Investments">📈 Investments</option>
                            <option value="Rental Income">🏠 Rental Income</option>
                            <option value="Bonus">🎯 Bonus</option>
                            <option value="Gift">🎁 Gift Received</option>
                            <option value="Refund">↩️ Refund</option>
                            <option value="Side Hustle">⚡ Side Hustle</option>
                            <option value="Other Income">💵 Other Income</option>
                        </optgroup>
                    </select>
                ) : (
                    <select name="category" value={tracker.category} onChange={trackerfunc}>
                        <option value="">Select Category</option>
                        <optgroup label="Essential">
                            <option value="Housing">🏠 Housing / Rent</option>
                            <option value="Groceries">🛒 Groceries</option>
                            <option value="Utilities">⚡ Utilities</option>
                            <option value="Transport">🚌 Transport</option>
                            <option value="Health">💊 Health / Medical</option>
                        </optgroup>
                        <optgroup label="Lifestyle">
                            <option value="Dining Out">🍽️ Dining Out</option>
                            <option value="Entertainment">🎬 Entertainment</option>
                            <option value="Shopping">🛍️ Shopping</option>
                            <option value="Subscriptions">📱 Subscriptions</option>
                            <option value="Education">🎓 Education</option>
                        </optgroup>
                        <optgroup label="Other">
                            <option value="Travel">✈️ Travel</option>
                            <option value="Fitness">💪 Fitness / Gym</option>
                            <option value="Family">👨‍👩‍👧 Family</option>
                            <option value="Gifts">🎁 Gifts</option>
                            <option value="Miscellaneous">📦 Miscellaneous</option>
                        </optgroup>
                    </select>
                )}

                <label>Note</label>
                <textarea placeholder="Add a note..." name="note" onChange={trackerfunc} value={tracker.note} />
                {error}
                <button>Add Expense</button>

            </form>
        </section>
    )
}

export default AddExpense