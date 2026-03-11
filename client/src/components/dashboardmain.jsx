import axios from "axios"
import Statcard from "./statcard.jsx"
import { Coins, TrendingUp, Wallet } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function Dashboardmain() {

    const navigate = useNavigate()

    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    console.log("Dashboardmain rendered")

    useEffect(() => {

        async function statsFetcher() {

            console.log("Fetching stats...")

            try {

                const response = await axios.get(
                    "http://localhost:3000/expense/statcard",
                    { withCredentials: true }
                )

                console.log("API SUCCESS:", response.data)

                setStats(response.data)
                setLoading(false)

            }
            catch (err) {

                console.log("First request failed:", err)

                try {

                    console.log("Trying refresh token...")

                    await axios.get(
                        "http://localhost:3000/refresh",
                        { withCredentials: true }
                    )

                    const response = await axios.get(
                        "http://localhost:3000/expense/statcard",
                        { withCredentials: true }
                    )

                    console.log("API SUCCESS AFTER REFRESH:", response.data)

                    setStats(response.data)
                    setLoading(false)

                }
                catch (err) {

                    console.log("Refresh failed → redirecting to login")

                    setError("Authentication failed")
                    setLoading(false)

                    navigate("/login")
                }

            }

        }

        statsFetcher()

    }, [])

    /* -------------------- UI STATES -------------------- */

    if (loading) {
        return <h2>Loading dashboard...</h2>
    }

    if (error) {
        return <h2>{error}</h2>
    }

    if (!stats) {
        return <h2>No stats available</h2>
    }

    /* -------------------- UI -------------------- */

    return (
        <div className="statcard-container">

            <Statcard
                Svgicon={Wallet}
                title="Balance"
                amount={stats.balance}
            />

            <Statcard
                Svgicon={TrendingUp}
                title="Total Money"
                amount={stats.totalincome}
            />

            <Statcard
                Svgicon={Coins}
                title="Most Expensive Transaction"
                amount={stats.maxexpense}
                category={stats.maxexpensecategory}
            />
            
        </div>
    )
}

export default Dashboardmain