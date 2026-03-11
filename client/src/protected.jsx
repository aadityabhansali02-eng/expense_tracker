import { useEffect, useState } from "react"
import { useNavigate, Outlet } from "react-router-dom"
import axios from "axios"

function Protect() {
    const navigate = useNavigate();
    const [auth, setAuth] = useState(null);

    useEffect(() => {
        const verify = async () => {
            try {
                await axios.get("http://localhost:3000/auth/verify", { withCredentials: true });
                console.log("✅ verified");
                setAuth(true);
            } catch (err) {
                try {
                    await axios.get("http://localhost:3000/auth/refresh", { withCredentials: true });
                    await axios.get("/auth/verify", { withCredentials: true });
                    console.log("✅ refreshed");
                    setAuth(true);
                } catch (err) {
                    console.log("❌ refresh failed:", err.response?.status);
                    setAuth(false);
                }
            }
        };

        verify();
    }, []);

    if (auth === null) return <div>..loading</div>;          // Still loading
    if (auth === false) {
        navigate("/login");
        return null;
    }

    return <Outlet />;
}

export default Protect;