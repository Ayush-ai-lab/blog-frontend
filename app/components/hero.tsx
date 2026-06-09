export default function Hero() {
  return (
    <div className="relative min-h-screen bg-[url('/images/hero.png')] bg-cover bg-center">
      
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-7xl mx-auto px-6 flex items-center min-h-screen">
        <div className="max-w-3xl text-white">
          <span className="px-4 py-2 rounded-full bg-white/20 backdrop-blur">
            Welcome To My Blog
          </span>

          <h1 className="mt-6 text-6xl font-bold leading-tight">
            Stories That Inspire
          </h1>

          <p className="mt-5 text-xl text-gray-200">
            Explore ideas, experiences and insights on technology,
            productivity and life.
          </p>

          <button className="mt-8 px-6 py-3 bg-white text-black rounded-lg font-semibold hover:scale-105 transition">
            Read Blogs
          </button>
        </div>
      </div>
    </div>
  );
}