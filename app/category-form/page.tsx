"use client"

import { useState } from "react";

export default function Page(){

    const [loading, setLoading] = useState(false)
    const [error,setError] = useState({})
    const [categoryform, setCategoryForm] = useState({
        name: "",
        short_description: "",
        description: "",
        status: "1"
    })

    const changeHandle = (e) => {
        setCategoryForm({
            ...categoryform, [e.target.name] : e.target.value
    })
    }

    const validation = () => {
        const error = {}

        if(!categoryform.name.trim()){
            error.name = "Name is required"
        }
        if(!categoryform.description.trim()){
            error.description = "Description is required"
        }
        if(!categoryform.short_description.trim()){
            error.short_description = "Short description is required"
        }
        if(!categoryform.status.trim()){
            error.status = "Status is required"
        }

        return error
    }

    const handleSubmit = async(e) => {
        e.preventDefault()

        const validationError = validation()

        if (Object.keys(validationError).length >0){
            setError(validationError)
            return
        }
        setError({})
        setLoading(true)
        const response =await fetch("/api/create-category",{
            method: "Post",
            headers : {
                "content-type" : "application/json"
            },
            body: JSON.stringify(categoryform)
        })

        const data = await response.json()
        setLoading(false)
    }

    return (<div className="">
        <form onSubmit={handleSubmit}>
            <div  className="mb-4"> 
                <label className="mb-1" htmlFor="name">Name</label>
                <input type="text" name="name" id="name" value={categoryform.name} onChange={changeHandle} placeholder="Enter the name" className="px-3 py-2 border rounded-lg border-gray-400 w-full"  />
                {error.name && <p className="text-red-500">{error.name}</p>}
            </div>
            <div className="mb-4">
                <label className="mb-1" htmlFor="short_description">Short Description</label>
                <input type="text" name="short_description" id="short_description" value={categoryform.short_description} onChange={changeHandle} placeholder="Enter the short_description" className="px-3 py-2 border rounded-lg border-gray-400 w-full"  />
                {error.short_description && <p className="text-red-500">{error.short_description}</p>}
            </div>
            <div className="mb-4">
                <label className="mb-1" htmlFor="description">Description</label>
                <input type="text" name="description" id="description" value={categoryform.description} onChange={changeHandle} placeholder="Enter the description" className="px-3 py-2 border rounded-lg border-gray-400 w-full"  />
                {error.description && <p className="text-red-500">{error.description}</p>}
            </div>
            <div className="mb-4">
                <label className="mb-1" htmlFor="status">Status</label>
                <select name="status" id="status" className="px-3 py-2 border rounded-lg border-gray-400 w-full" value={categoryform.status} onChange={changeHandle}>
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                </select>
                {error.status && <p className="text-red-500">{error.status}</p>}
            </div>
            <div>
                <button className="bg-blue-600 px-3 py-2 rounded " type="submit">{loading ? "Submitting..." : "Submit"}</button>
            </div>
        </form>
    </div>);
}