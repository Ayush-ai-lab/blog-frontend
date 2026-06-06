import Image from "next/image";

export default function Blog(){
    return (<>
        <div>
            <Image src="/images/hero.png" alt="blog" height="400" width="400" />
            <div className="flex justify-between mt-2">
            <p className="text-xl font-semibold">Blog <span className="text-gray-500 text-sm">By Ayush</span></p>
            <p>06/06/26</p>
            </div>
            <p className="text-md mt-4">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestiae, distinctio nostrum? Impedit praesentium quam quis velit, quae deserunt.</p>
        </div>
    </>);
}