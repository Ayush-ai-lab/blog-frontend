"use client"

import { useState } from "react"

export default function Form() {
    const [blogData, setBlogData] = useState({
        title: "",
        short_description: "",
        description: "",
        image: ""
    })

    const [error, setError] = useState({})
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setBlogData({
            ...blogData,
            [e.target.name]: e.target.value
        })
    }

    const validation = () => {
        const error = {}

        if (!blogData.title.trim()) {
            error.title = "Title is required"
        }

        if (!blogData.short_description.trim()) {
            error.short_description = "Short description is required"
        }

        if (!blogData.description.trim()) {
            error.description = "Description is required"
        }

        if (!blogData.image.trim()) {
            error.image = "Image is required"
        }

        return error
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const validationError = validation()

        if (Object.keys(validationError).length > 0) {
            setError(validationError)
            return
        }

        setError({})

        console.log(blogData)
    }

    return (
        <div className="bg-gray-200 min-h-screen flex justify-center items-center p-5">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl">
                <h2 className="text-2xl font-bold mb-5">Create Blog</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block mb-1">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={blogData.title}
                            onChange={handleChange}
                            className="w-full border rounded-lg border-gray-400 py-2 px-3"
                            placeholder="Enter title"
                        />
                        {error.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.title}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1">
                            Short Description
                        </label>
                        <input
                            type="text"
                            name="short_description"
                            value={blogData.short_description}
                            onChange={handleChange}
                            className="w-full border rounded-lg border-gray-400 py-2 px-3"
                            placeholder="Enter short description"
                        />
                        {error.short_description && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.short_description}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1">Description</label>
                        <textarea
                            name="description"
                            value={blogData.description}
                            onChange={handleChange}
                            rows="5"
                            className="w-full border rounded-lg border-gray-400 py-2 px-3"
                            placeholder="Enter description"
                        />
                        {error.description && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.description}
                            </p>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1">Image URL</label>
                        <input
                            type="text"
                            name="image"
                            value={blogData.image}
                            onChange={handleChange}
                            className="w-full border rounded-lg border-gray-400 py-2 px-3"
                            placeholder="Enter image url"
                        />
                        {error.image && (
                            <p className="text-red-500 text-sm mt-1">
                                {error.image}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-500 text-white py-2 rounded-lg"
                    >
                        {loading ? "Submitting..." : "Create Blog"}
                    </button>
                </form>
            </div>
        </div>
    )
}