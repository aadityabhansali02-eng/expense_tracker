import axios from "axios"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

function logout() {
    const navigate = useNavigate()
    useEffect(() => {

        async function verify() {

            try {
                await axios.get("http://localhost:3000/auth/logout", { withCredentials: true })
                navigate("/")


            }
            catch (err) {
                try {
                    await axios.get("http://localhost:3000/auth/refresh", { withCredentials: true })
                    await axios.get("http://localhost:3000/auth/logout", { withCredentials: true })
                    navigate("/")
                }
                catch (err) {

                } finally {
                    navigate("/")
                }

            }

        }
        verify()
    })
}
export default logout