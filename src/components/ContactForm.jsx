import { useState } from "react"

function ContactForm(){ 
    const [formData, setFormData] = useState({ 
        fullName: '',
        email: '',
        phone: '',
        message: '',
        conactMe: '',
        isAccess: true 
    })
function handleChange(event){
    const { name, value, type, checked } = event.target

    setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
    }))
}

function handleSubmit(){
    event.preventDefault();

    console.log(formData); // zapros depi api

    setFormData({
         fullName: '',
         email: '',
         phone: '',  
         message: '', 
         conactMe:'', 
         isAccess: true
        })
}
return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mt-5">Contact Us</h2>
        <div className="flex w-full max-w-4xl flex-col items-start justify-center gap-4 px-4 sm:flex-row sm:gap-8">
             <div className="mt-5 flex w-full min-w-0 flex-col gap-4 sm:w-auto sm:flex-1">
                <input
                    className="border rounded-2xl h-10 px-3 w-full"
                    name="fullName"
                    type="text"
                    placeholder="Type your name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />
                <input
                    className="border rounded-2xl h-10 px-3 w-full"
                    type="email"
                    name="email"
                    placeholder="Type your email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <input
                    className="border rounded-2xl h-10 px-3 w-full"
                    type="tel"
                    name="phone"
                   placeholder="+374 xx xxxxxx"
                   pattern="\+374 [0-9]{2} [0-9]{6}"
                    value={formData.phone}
                    onChange={handleChange}
                />
                <select
                    className="border rounded-2xl h-10 px-3 w-full"
                    name="conactMe"
                    value={formData.conactMe}
                    onChange={handleChange}
                >
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                </select>
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        name="isAccess"
                        onChange={handleChange}
                        checked={formData.isAccess}
                    />
                    Access ...
                </label>
                <button
                        type="submit"
                        className="  mx-auto inline-block mt-8 bg-rose-400/90 hover:bg-rose-400/70 text-cyan-950 font-bold rounded-full px-8 py-3 hover:scale-105 active:scale-95 transition-transform">
                        Submit
                </button>
            </div>
            <div className="mt-0 w-full min-w-0 sm:mt-5 sm:w-auto sm:flex-1">
                <textarea
                    name="message"
                    className="border rounded-2xl p-3 w-full h-64 resize-y"
                    placeholder="Type your message..."
                    value={formData.message}
                    onChange={handleChange}
                />
            </div>
        </div>
    </form>
)
}
export default ContactForm;
