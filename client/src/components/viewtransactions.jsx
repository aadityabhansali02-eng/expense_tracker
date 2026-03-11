import { useState, useEffect, useRef } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Trash } from "lucide-react"
function viewt() {
    const navigate = useNavigate()
    const [arr, setarr] = useState([])
    const [error, seterror] = useState("")
    const [page, setPage] = useState(1)
    const [limit, setLimit] = useState(10)
    const myref = useRef(null);
    const hasmore = useRef(true);
    const [search, setsearch] = useState("")
    const [filter, setfilter] = useState({
        type: "",
        category: ""
    })
    function pagechanged(event) {
        const pager = Number(event.target.value);
        if (pager >= 1)
            setPage(pager)
        else setPage(1)
    }
    function filterchanged(event) {
        console.log("hello im changing now")
        const { name, value } = event.target
        if (name === "type") {
            setfilter({ category: "", [name]: value })
        }
        else {
            setfilter({ ...filter, [name]: value })
        }

    }
    function searchchanged(event) {
        setsearch(event.target.value)

    } async function handlesubmit(e) {
        e.preventDefault()
        setsearch(e.target.searcher.value)
        setarr([])
        setPage(1)
    }
    useEffect(() => {
        setarr([]);
        setPage(1); // force a change
        setTimeout(() => setPage(1), 0); // then set to 1
    }, [filter]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasmore.current) {
                observer.disconnect()
                setPage(prev => prev + 1)

            }
        })
        if (myref.current) {
            observer.observe(myref.current)
        }
        async function db() {

            try {

                const response = await axios.get("http://localhost:3000/expense", {
                    params: {
                        ...filter,
                        page: page,
                        limit: limit, search: search
                    },
                    withCredentials: true
                })
                if (response.data.length < 10) hasmore.current = false
                else hasmore.current = true
                setarr(prev => {
                    const newdata = response.data.filter(resp => !prev.some(p => p._id === resp._id))
                    return [...prev, ...newdata]
                })
            }
            catch (err) {
                if (err.response?.status === 401) {
                    try {
                        await axios.get("http://localhost:3000/refresh", { withCredentials: true })
                        const responses = await axios.get("http://localhost:3000/expense", {
                            params: {
                                ...filter,
                                page: page,
                                limit: limit, search: search

                            }, withCredentials: true
                        })
                        if (responses.data.length < 10) hasmore.current = false
                        else hasmore.current = true
                        setarr(prev => {
                            const newdata = responses.data.filter(resp => !prev.some(p => p._id === resp._id))
                            return [...prev, ...newdata]
                        })
                    }
                    catch (err) {
                        navigate("/login")

                    }
                } else if (err.response?.status === 400) {
                    seterror(err.response.data.message)
                }
                else {
                    seterror("something went wrong")
                }

            }

        }
        db()
    }, [filter, page, search])

    async function deletehandler(expenseid) {
        try {
            await axios.delete(`http://localhost:3000/expense/delete/${expenseid}`, { withCredentials: true })
            setarr(prev => prev.filter(p => p._id !== expenseid))

        }
        catch (err) {
            try {
                await axios.get("http://localhost:3000/auth/refresh")
                await axios.delete(`http://localhost:3000/expense/delete/${expenseid}`, { withCredentials: true })
                setarr(prev => prev.filter(p => p._id !== expenseid))
            }
            catch (err) {
                navigate("/login")
            }


        }




    }
    return (
        <section>
            <h1>Transactions</h1>
            <form onSubmit={handlesubmit}>

                <select name="type" id="" onChange={filterchanged} value={filter.type}>
                    <option value="">Transaction Type</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>


                {

                    filter.type === "income" ?
                        <select name="category" id="" onChange={filterchanged} disabled={!filter.type} value={filter.category}>
                            <option value="">Select A Category</option>
                            <optgroup label="Income">
                                <option value="Salary">Salary</option>
                                <option value="Freelance">Freelance</option>
                                <option value="Business">Business</option>
                                <option value="Investments">Investments</option>
                                <option value="Rental Income">Rental Income</option>
                                <option value="Bonus">Bonus</option>
                                <option value="Gift">Gift</option>
                                <option value="Refund">Refund</option>
                                <option value="Side Hustle">Side Hustle</option>
                                <option value="Other Income">Other Income</option>
                            </optgroup>
                        </select> :
                        <select name="category" onChange={filterchanged} disabled={!filter.type} value={filter.category}>
                            <option value="">Select a Category</option>
                            <optgroup label="Expense">
                                <option value="Housing">Housing</option>
                                <option value="Groceries">Groceries</option>
                                <option value="Utilities">Utilities</option>
                                <option value="Transport">Transport</option>
                                <option value="Health">Health</option>
                                <option value="Dining Out">Dining Out</option>
                                <option value="Entertainment">Entertainment</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Subscriptions">Subscriptions</option>
                                <option value="Education">Education</option>
                                <option value="Travel">Travel</option>
                                <option value="Fitness">Fitness</option>
                                <option value="Family">Family</option>
                                <option value="Gifts">Gifts</option>
                                <option value="Miscellaneous">Miscellaneous</option>
                            </optgroup>
                        </select>

                }
                <input type="text" placeholder="search here" name="searcher" />
                <button type="submit">SUBMIT</button>
            </form>





            <table border="1">
                <thead>
                    <tr>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Note</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {arr.map(expense => (
                        <tr key={expense._id}>
                            <td>{expense.type}</td>
                            <td>{expense.category}</td>
                            {expense.type === "expense" ?
                                <td>-{expense.amount}</td> :
                                <td>+{expense.amount}</td>
                            }
                            <td>{expense.note}</td>
                            <td>{new Date(expense.createdAt).toLocaleDateString()}</td>
                            <td>{new Date(expense.createdAt).toLocaleTimeString().split(":").slice(0, 2).join(":")}</td>
                            <td><button onClick={() => deletehandler(expense._id)}><Trash /></button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {console.log(error)}
            {/* <form onSubmit={(event) => { event.preventDefault() }}>
                <label >Page No:</label>
                <button disabled={page == 1} onClick={(e) => { if (page > 1) setPage(page - 1) }}>Prev</button>
                <input type="number" min="1" onChange={pagechanged} value={page} />
                <button onClick={(e) => { setPage(page + 1) }}>Next</button>
            </form> */}
            <div id="bottom" ref={myref}></div>
        </section >

    )
}


export default viewt