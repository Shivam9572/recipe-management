import { createContext } from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";






export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const baseApi = axios.create({
        baseURL: 'http://localhost:5000/api/', // Replace with your API's base URL
        timeout: 5000, // Optional: sets a request timeout
        headers: {
            'Content-Type': 'application/json',
        },
    });
    const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem("token") ? true : false);

    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    let redirect;
    const login = async (email, password) => {
        try {
            let userRes = await baseApi.post("auth/login", { email, password });

            if (userRes.status != 200 && !userRes.data["token"]) {

                throw new Error(userRes.data.message);
            }
            localStorage.setItem("token", userRes.data.token);


            let res = await baseApi.get("favourite", {
                headers: {
                    token: localStorage.getItem("token"),
                    logged: true
                }
            });
            let data = res.data.collections;
            data = data.map((c) => {
                const favourites = c.favourites.map((f) => f.recipe.id);
                return { id: c.id, name: c.name, favourites }
            })

            data = JSON.stringify(data);


            alert("login successfully");

            localStorage.setItem("collections", data);

            setIsAuthenticated(true);


            localStorage.setItem("profile", JSON.stringify(userRes.data.user));
            if (redirect) {

                navigate(redirect);
            } else {


                navigate("/");
            }


        } catch (error) {
            console.log(error);
            alert(error.message);
        }
    }

    const signup = async (name, email, password, cPassword) => {
        try {

            let res = await baseApi.post("auth/register", { name, email, password, cPassword });
            if (res.status != 200) {

                throw new Error(res.data.message)
            }

            alert("successfully sigup");


            return;

        } catch (error) {

            return error.message;
        }
    }

    const logout = () => {
        try {

            let isLogout = confirm("are you sure logout?");
            if (isLogout) {
                localStorage.removeItem("token");
                setIsAuthenticated(false);
                localStorage.removeItem("collections");
                localStorage.removeItem("profile");
                localStorage.removeItem("recipe");
                delete window.currentUser;
                setUser(null);
                navigate("/");
            }
        } catch (error) {
            console.log(error);
            alert("something went wrong");
        }
    }

    const handleShare = async (id,title,description) => {
        const url = `${window.location.origin}/recipe/${id}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: title,
                    text: description,
                    url: url,
                });
            } catch (err) {
                console.log("Share cancelled");
            }
        } else {
            try {
                await navigator.clipboard.writeText(url);
                alert("Link copied to clipboard!");
            } catch (err) {
                alert("Copy failed");
            }
        }
    };
    return (
        <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, user, setUser, login, signup, logout, baseApi,handleShare }}>
            {children}
        </AuthContext.Provider>
    )

}



