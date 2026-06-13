"use client"

import { useState } from "react"
export default function Login(){
    const [formData,setFormData] = useState({
        email: "",
        password: ""
    })

    const [error,setError] = useState({})
    const [loading,setLoading] = useState(false)
    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name] : e.target.value 
    })
    }

    const validation = () => {
        const error = {}
        
        if(!formData.email.trim()){
            error.email = "Email is required"
        }

        if(!formData.password.trim()){
            error.password = "Password is required" 
        }
        return error
    }


    const handleSubmit = async(e) => {
        e.preventDefault();

        const validationError = validation();

        if(Object.keys(validationError).length > 0){
            setError(validationError)
            return 
        }
        setError({})
        try {
            setLoading(true)
            const response = await fetch("api/login",{
                method: "Post",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(formData)
            })

            const data = await response.json()

            if(!response.ok){
                throw new Error(data.message || "something went wrong")
            }

            console.log(data)
        
            setFormData({
                email: "",
                password: ""

            }
            )
        } catch(error) {
            console.error(error.message)
        }
        finally {
    setLoading(false)
}
        
    }
    return (<>
            <div className="flex bg-gray-200 h-screen justify-center items-center">
                <div className="w-sm bg-white rounded-lg p-5">
                    <form action="" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email">Email</label>
                            <input type="email" name="email" className="w-full px-2 py-1 border-gray-400 rounded-xl border" placeholder="Please Enter your email" value={formData.email} onChange={handleChange}/>
                            {error.email && <p className="text-red-500 text-md">{error.email}</p>}
                        </div>
                        <div className="mt-3">
                            <label htmlFor="password">Password</label>
                            <input type="password" name="password" className="w-full px-2 py-1 border-gray-400 rounded-xl border" placeholder="Please Enter your password" value={formData.password} onChange={handleChange}/>
                            {error.password && <p className="text-red-500 text-md">{error.password}</p>}
                        </div>
                        <div className="text-center mt-3">
                            <button type="submit" className="bg-blue-400 w-full py-1 rounded-md text-white">{loading ? "Logging" : "Login"}</button>
                        </div>
                    </form>
                </div>
            </div>
        </>)
}
