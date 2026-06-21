import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const OAuthSuccess = () => {

    const [searchParams] = useSearchParams();

    useEffect(() => {

        const token = searchParams.get("token");

        const finishLogin = async () => {
            if (!token) {
                window.location.href = "/";
                return;
            }

            const loginMode = sessionStorage.getItem("loginMode") || "USER";

            localStorage.setItem("token", token);

            try {
                const response = await axios.get("http://localhost:8080/api/auth/me", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (loginMode === "ADMIN" && !response.data.admin) {
                    localStorage.removeItem("token");
                    sessionStorage.removeItem("loginMode");
                    alert("This account is not admin. Please login as user.");
                    window.location.href = "/";
                    return;
                }

                sessionStorage.removeItem("loginMode");
                alert(response.data.admin ? "Admin Login Successful" : "User Login Successful");
                window.location.href = "/";
            } catch (error) {
                console.error("Login verification failed:", error);
                localStorage.removeItem("token");
                sessionStorage.removeItem("loginMode");
                alert("Login verification failed. Please try again.");
                window.location.href = "/";
            }
        };

        finishLogin();

    }, []);

    return <h2>Logging in...</h2>;
};

export default OAuthSuccess;
