function Hero() {
    return (
        <section id="home"
        className="min-h-[75vh] flex items-center justify-center bg-gradiant-to-br from-violet-50 to-cyan-50 px-6 py-20">

            <div className="max-w-4xl mx-auto text-center">

                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                    Empower Your Skills, Elevate Others
                </h1>

                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                    SkillSwap is a collaborative platform where your can exchange knowledge with
                    like-minded learners.
                    Share what you know and discover new skills to learn.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                    <a href="#join"
                    className="bg-violet-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-violet-700 transition">
                        Join Skill Swap Now
                    </a>

                    <a href="#skills"
                    className="bg-cyan-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-cyan-600 transition">
                        Explore Some Skill Swaps!
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;