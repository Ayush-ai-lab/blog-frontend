export default function Form(){
    return (<>
        <div className="mx-auto py-14">
            <form action="">
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" className="w-full py-1 px-2 rounded-lg border border-gray-400 " name="name" placeholder="Enter the name"/>
                </div>
                <div className="mt-2">
                    <label htmlFor="email">Email</label>
                    <input type="email" className="w-full py-1 px-2 rounded-lg border border-gray-400 " name="email" placeholder="Enter the email"/>
                </div>
                <div className="mt-2">
                    <label htmlFor="number">Number</label>
                    <input type="number" className="w-full py-1 px-2 border border-gray-400 rounded-md" name="number" placeholder="Enter the number"/>
                </div>
                <div className="mt-2">
                    <label htmlFor="message">Message</label>
                    <textarea name="name" id="name" placeholder="Please enter your message" className="w-full py-1 px-2 border border-gray-400 rounded-lg" rows={5}></textarea>
                </div>
            </form>
        </div>
    </>)
}