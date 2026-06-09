import Image from "next/image";

export default function BlogDetails() {

  const blog = {
    id: 1,
    title: "Building REST APIs with FastAPI",
    category: "Backend",
    image: "/images/hero.png",
    author: "Ayush Kumar",
    createdAt: "7 June 2026",
    readTime: "5 min read",
    content: [
      {
        type: "paragraph",
        value:
          "FastAPI is one of the most popular Python frameworks for building APIs. It provides automatic validation, type hints and excellent performance.",
      },
      {
        type: "heading",
        value: "Why FastAPI?",
      },
      {
        type: "paragraph",
        value:
          "FastAPI combines speed, simplicity and modern Python features. It is widely used for backend development and microservices.",
      },
      {
        type: "quote",
        value:
          "FastAPI is one of the fastest web frameworks available for Python.",
      },
      {
        type: "heading",
        value: "Installation",
      },
      {
        type: "code",
        value: "pip install fastapi uvicorn",
      },
      {
        type: "paragraph",
        value:
          "After installation you can create your first API endpoint and run the application using Uvicorn.",
      },
    ],
    tags: ["FastAPI", "Python", "Backend"],
    relatedCategories: [
      "Backend",
      "Python",
      "FastAPI",
      "API Development",
    ],
    authorInfo: {
      name: "Ayush Kumar",
      bio: "Full Stack Developer focused on Laravel, FastAPI and Next.js.",
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Hero */}
      <div className="mb-10">
        <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
          {blog.category}
        </span>

        <h1 className="mt-4 text-5xl font-bold leading-tight">
          {blog.title}
        </h1>

        <div className="mt-4 flex items-center gap-3 text-gray-500">
          <span>{blog.author}</span>
          <span>•</span>
          <span>{blog.createdAt}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

        {/* Content */}
        <div className="lg:col-span-3">

          <Image
            src={blog.image}
            alt={blog.title}
            width={1200}
            height={600}
            className="w-full h-[500px] rounded-3xl object-cover"
          />

          <article className="mt-10 space-y-6">

            {blog.content.map((item, index) => {
              if (item.type === "heading") {
                return (
                  <h2
                    key={index}
                    className="text-3xl font-bold text-black"
                  >
                    {item.value}
                  </h2>
                );
              }

              if (item.type === "quote") {
                return (
                  <blockquote
                    key={index}
                    className="border-l-4 border-blue-500 pl-4 italic text-gray-600"
                  >
                    {item.value}
                  </blockquote>
                );
              }

              if (item.type === "code") {
                return (
                  <div
                    key={index}
                    className="rounded-xl bg-gray-900 p-4 text-white overflow-x-auto"
                  >
                    <code>{item.value}</code>
                  </div>
                );
              }

              return (
                <p
                  key={index}
                  className="leading-8 text-gray-700"
                >
                  {item.value}
                </p>
              );
            })}

          </article>

          {/* Tags */}
          <div className="mt-10 flex flex-wrap gap-3">
            {blog.tags.map((tag, index) => (
              <span
                key={index}
                className="rounded-full bg-gray-100 px-4 py-2"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author */}
          <div className="mt-12 rounded-3xl bg-gray-50 p-6">
            <h3 className="text-xl font-bold">
              {blog.authorInfo.name}
            </h3>

            <p className="mt-2 text-gray-600">
              {blog.authorInfo.bio}
            </p>
          </div>

        </div>

        {/* Sidebar */}
        <aside>
          <div className="sticky top-24">

            <h3 className="mb-4 text-xl font-bold">
              Related Categories
            </h3>

            <div className="space-y-4">
              {blog.relatedCategories.map((category, index) => (
                <div
                  key={index}
                  className="rounded-2xl border p-4 hover:shadow-md cursor-pointer"
                >
                  {category}
                </div>
              ))}
            </div>

          </div>
        </aside>

      </div>
    </div>
  );
}