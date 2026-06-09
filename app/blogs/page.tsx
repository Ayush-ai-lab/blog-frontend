import Blog from "../components/blogCard";

export default function CategoryForm(){

    const Blogs = [{name:"Fastapi", src:"/images/hero.png", auther:"python", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet",createdat:"5/6/2026",category: "Backend" },
        {name:"Fastapi", src:"/images/hero.png", auther:"python", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026",category: "Backend"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet",  createdat:"5/6/2026",category: "Backend"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python", category: "Backend",shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python", category: "Backend",shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python", category: "Backend",shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"},
        {name:"Fastapi", src:"/images/hero.png", auther:"python",category: "Backend", shortdescription:"Lorem ipsum, dolor sit amet ispsum consectetur adipisicing elit sit amet", createdat:"5/6/2026"}
    ]

    return (<>
    <div>
        <h2 className="text-5xl font-semibold text-center mt-10">Blogs</h2>
    </div>
    <div className="grid grid-cols-1 sm:gird-cols-2 md:grid-cols-4 gap-5 py-14 max-w-7xl mx-auto">
        {Blogs.map((blog,index) => (
            <Blog key={index} name={blog.name} src={blog.src} auther={blog.auther} shortdescription={blog.shortdescription} createat={blog.createdat} category={blog.category}/>
        ))}
    </div>
    </>);
}