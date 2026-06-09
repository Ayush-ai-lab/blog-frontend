import Image from "next/image";

export default function CategoryDetails() {

  const category = {
    id: 1,
    name: "Backend",
    image: "/images/hero.png",
    description:
      "Explore Backend Development tutorials including FastAPI, Laravel, Django, Node.js and more.",
    totalArticles: 32,

    blogs: [
      {
        id: 1,
        title: "Building APIs with FastAPI",
        image: "/images/hero.png",
        author: "Ayush Kumar",
        createdAt: "7 June 2026",
        shortDescription:
          "Learn how to build modern APIs using FastAPI and Python.",
      },
      {
        id: 2,
        title: "Laravel Authentication Guide",
        image: "/images/hero.png",
        author: "Ayush Kumar",
        createdAt: "5 June 2026",
        shortDescription:
          "Complete Laravel authentication implementation guide.",
      },
      {
        id: 3,
        title: "Node.js REST API",
        image: "/images/hero.png",
        author: "Ayush Kumar",
        createdAt: "1 June 2026",
        shortDescription:
          "Create scalable REST APIs using Node.js and Express.",
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Hero Section */}
      <div className="relative h-[400px] rounded-3xl overflow-hidden">

        <Image
          src={category.image}
          alt={category.name}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute bottom-10 left-10 text-white">
          <p className="text-sm uppercase tracking-widest">
            Category
          </p>

          <h1 className="text-6xl font-bold mt-2">
            {category.name}
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-gray-200">
            {category.description}
          </p>

          <div className="mt-4 inline-flex rounded-full bg-white/20 px-4 py-2 backdrop-blur">
            {category.totalArticles} Articles
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

        <div className="rounded-2xl border p-5">
          <p className="text-gray-500">Articles</p>
          <h3 className="text-3xl font-bold">
            {category.totalArticles}
          </h3>
        </div>

        <div className="rounded-2xl border p-5">
          <p className="text-gray-500">Category</p>
          <h3 className="text-3xl font-bold">
            {category.name}
          </h3>
        </div>

      </div>

      {/* Latest Articles */}
      <div className="mt-16">

        <h2 className="text-4xl font-bold mb-8">
          Latest Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {category.blogs.map((blog) => (
            <div
              key={blog.id}
              className="overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-xl transition"
            >

              <Image
                src={blog.image}
                alt={blog.title}
                width={400}
                height={250}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">

                <h3 className="text-xl font-bold">
                  {blog.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {blog.shortDescription}
                </p>

                <div className="mt-4 flex justify-between text-sm text-gray-500">
                  <span>{blog.author}</span>
                  <span>{blog.createdAt}</span>
                    </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}