import Image from "next/image";

interface CategoryData {
  name: string;
  src: string;
  shortdescription: string;
  artical: number;
}

export default function CategoryCard({
  name,
  src,
  shortdescription,
  artical,
}: CategoryData) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Image Section */}
      <div className="relative h-56 overflow-hidden">

        <Image
          src={src}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* Category Name */}
        <div className="absolute bottom-5 left-5">
          <h2 className="text-2xl font-bold text-white">
            {name}
          </h2>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {artical} Articles
          </span>

          <button className="text-blue-600 font-semibold hover:translate-x-1 transition">
            →
          </button>
        </div>

        <p className="mt-4 text-sm text-gray-600 line-clamp-3">
          {shortdescription}
        </p>

      </div>
    </div>
  );
}