export default function Form(){
    return (<>
        <div>
            <form action="">
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" className="w-full py-1 px-2" name="name" placeholder="Enter the name"/>
                </div>
            </form>
        </div>
    </>)
}