import Image from "next/image";
interface Blogsdata {
    name: string,
    src: string,
    auther: string,
    shortdescription: string,
    createat: string,
    category: string
}

export default function Blog({ name, src, category, auther, shortdescription, createat }: Blogsdata) {
    return (<>
        <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <Image src={src} alt="blog" height={400} width={400}  className="w-full object-cover"/>
            <div className="p-3">
                <span className="py-1 px-3 rounded-xl bg-blue-500 text-white">{category}</span>
                <p className="text-md font-semibold mt-3">{name} </p>
                <p className="text-md mt-1 ">{shortdescription}</p>
                    <div className="flex justify-between mt-1">
                        <p className="text-gray-500 text-sm">{auther}</p>
                        <p>{createat}</p>
                    </div>
            </div>
        </div>
    </>);
}