import { useNavigate } from "react-router-dom"
import { useState } from "react"
import axios from "axios"

function SetIncome({ skipper }) {
    const [income, setIncome] = useState("")
    const navigate = useNavigate()

    async function handlesubmit(e) {
        e.preventDefault()

        try {
            await axios.post(
                "http://localhost:3000/auth/user/setincome",
                { income: Number(income) },
                { withCredentials: true }
            )

            navigate("/dashboard")
        } catch (err) {
            try {
                await axios.get(
                    "http://localhost:3000/auth/refresh",
                    { withCredentials: true }
                )

                await axios.post(
                    "http://localhost:3000/auth/user/setincome",
                    { income: Number(income) },
                    { withCredentials: true }
                )

                navigate("/dashboard")
            } catch {
                navigate("/login")
            }
        }
    }

    return (
        <form onSubmit={handlesubmit}>
            <div>
                <input
                    type="number"
                    min="0"
                    placeholder="enter your income"
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                /> /Year
            </div>

            <button type="submit">NEXT</button>
            {skipper === "true" &&
                <button type="button" onClick={() => navigate("/dashboard")}>SKIP</button>}
        </form>
    )
}

export default SetIncome