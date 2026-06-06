import Image from "next/image"

export default function CategoryCard(){
    return (<>
        <div className="relative ">
            <Image src="/images/hero.png" alt="" height={700} width={400}/>
            <h2 className="p-3 text-2xl absolute bottom-1 text-white">
                Python
            </h2>    
        </div>
    </>)
}