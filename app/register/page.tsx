"use client"

import { useState } from "react";


export default function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        number: "",
        password: ""
    })

    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        setFormData({
            ...formData, [e.target.name]: e.target.value
        })
    }

    const validation = () => {
        const errors = {};
        if (!formData.name.trim()) {
            errors.name = "Name is required"
        }

        if (!formData.email.trim()) {
            errors.email = "Email is required"
        }

        if (!formData.number.trim()) {
            errors.number = "Number is required"
        }

        if (!formData.password.trim()) {
            errors.password = "Enter the password"
        }
        return errors;
    };

    const handleSumbit = async (e) => {
        e.preventDefault();

        const validationError = validation();

        if (Object.keys(validationError).length > 0) {
            setErrors(validationError);
            return
        }

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong")
            }

            console.log("success", data);

            setFormData({
                name: "",
                email: "",
                number: "",
                password: ""
            });
            setErrors({});
        } catch (error) {
            console.error(error.message);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800">
                        Create Account
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Register to continue
                    </p>
                </div>

                <form className="mt-8 space-y-5" onSubmit={handleSumbit}>

                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.name} onChange={handleChange}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.email} onChange={handleChange}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="number"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Mobile Number
                        </label>
                        <input
                            type="tel"
                            id="number"
                            name="number"
                            placeholder="Enter your mobile number"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.number}
                            onChange={handleChange}
                        />
                        {errors.number && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.number}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={formData.password}
                            onChange={handleChange}
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition duration-300"
                    >
                        Register
                    </button>

                    <p className="text-center text-gray-500 text-sm">
                        Already have an account?
                        <span className="text-blue-600 cursor-pointer ml-1 hover:underline">
                            Login
                        </span>
                    </p>

                </form>
            </div>
        </div>
    );
}