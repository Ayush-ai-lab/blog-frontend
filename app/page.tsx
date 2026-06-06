import Image from "next/image";
import CategoryCard from "./components/categoryCard";
import Hero from "./components/hero";
import Blog from "./components/blogCard";
export default function Home() {
  return (
    <div className="bg-zing-50">
        <Hero />
      
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 py-14">
          <CategoryCard />
          <CategoryCard />
          <CategoryCard />
          <CategoryCard />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 py-14 gap-5">
        <Blog />
        <Blog />
        <Blog />
        <Blog />
      </div>
    </div>
  );
}
