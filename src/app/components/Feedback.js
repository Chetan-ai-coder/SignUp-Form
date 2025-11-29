"use client"
import { useState } from "react";

export default function feedback() {

    // const [form, setForm] = useState({name: "", email: "", message:"",}); // We need a change here
    // const [loading, setLoading] = useState(false);
    // const [error, setError] = useState("");
    // const [success, setSuccess] = useState("");

    // async function handleSubmit(e) {
    //     e.preventDefault();
    //     setError("");
    //     setSuccess("");

    //     if(!form.message.trim()){
    //         setError("Message is required");
    //         return;
    //     }

    //     setLoading(true);
    //     try{
    //         const res = await fetch("/api/feedback",{
    //             metod:"POST",
    //             headers: {"Content-Type": "application/json"},
    //             body: JSON.stringify(form),
    //         });

    //         if(!res.ok) throw new Error("Server error!");

    //         setSuccess("Feedback submitted successfully!");

    //         setForm({name: "", email:"", message:""}); // We need change here

    //         if(onSuccess) onSuccess();

    //     } catch (err){
    //         setError(err.message);
    //     } finally{
    //         setLoading(false);
    //     }
    // }

    return (

        // Main Section start
        <div className="main-section">
            {/* Form section start */}
            <div>
                
            </div>
            {/* Form section end */}
        </div>
        // Main Section end

    )
}