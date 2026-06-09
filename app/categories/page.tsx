import Image from "next/image";
import CategoryCard from "../components/categoryCard";
export default function CategoryForm() {
    const Category = [{ src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    { src: "/images/hero.png", name: "Backend", artical: 32, shortdescription: "Lorem ipsum, dolor sit amet ispsum" },
    ]
    return (<>
        <div className="">
            <div className="text-center mt-5">
                <h1 className="text-3xl font-semibold">Browse Category</h1>
                <p className="text-md text-gray-600">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolores, enim.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-20">
                {Category.map((item,index)=>(
                    <CategoryCard key={index} src={item.src} name={item.name} artical={item.artical} shortdescription={item.shortdescription}/>
                ))}
            </div>
        </div>
    </>);
}