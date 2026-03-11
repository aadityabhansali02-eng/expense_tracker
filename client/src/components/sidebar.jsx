import { Link } from "react-router-dom"
import { Home, Plus, HandCoins, Coins, LogOut } from "lucide-react"
function sidebar() {
    return (<>
        <aside>
            <Link to="/dashboard" >
                <Home />
                Dashboard
            </Link>
            <Link to="/dashboard/addExpense" >
                <Plus />
                Add Expense
            </Link>
            <Link to="/dashboard/viewtransactions" >
                <HandCoins />
                view transactions
            </Link>
            <Link to="/setincomes">
                <Coins />
                set income
            </Link  >
            <Link to="/logout">
                <LogOut />
                logout
            </Link>

        </aside>
    </>)



}








export default sidebar