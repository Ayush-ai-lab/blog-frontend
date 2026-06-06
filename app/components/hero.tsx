export default function Hero(){
    return(
        <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-[url('/images/hero.png')]">
            <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
                <div className="w-full lg:w-1/2 text-white py-20 lg:py-24">
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                        Stories that inspire.
                    </h1>
                    <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed">
                        Explore idea and experiences and insights on life, technology, productivity and more
                    </p>
                </div>
            </div>
        </div>
    )
}