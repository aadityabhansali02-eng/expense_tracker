import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
function register() {
    const navigate = useNavigate()
    const [tracker, settracker] = useState({
        name: "",
        email: "",
        password: ""

    })
    const [error, seterror] = useState("")
    async function handleSubmit(event) {
        event.preventDefault();
        const data = tracker
        try {
            const response = await axios.post("http://localhost:3000/auth/registersubmit", data, { withCredentials: true })
            navigate("/setincome")
        }
        catch (err) {
            console.log(err.response.data.message)
            seterror(err.response.data.message)
        }


    }
    function trackerfunc(event) {
        const { name, value } = event.target
        settracker({ ...tracker, [name]: value })

    }



    return (<>
        <header>
            <form onSubmit={handleSubmit}>
                <input type="text" name="firstname" placeholder="enter your first name" onChange={trackerfunc} />
                <input type="text" name="email" placeholder="enter your email" onChange={trackerfunc} value={tracker.email} />
                <input type="password" name="password" placeholder="enter your password" onChange={trackerfunc} value={tracker.password} />
                {error}
                <input type="submit" />
            </form>

        </header>

    </>)





}
export default register