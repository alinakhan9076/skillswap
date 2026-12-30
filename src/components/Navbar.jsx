function Navbar() {
    return (
        <nav className="w=full bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-6 p-5 flex items-center justify-between">

                <a href="#home"
                className="text-2xl font-bold text-violet-700">
                    SkillSwap
                </a>

                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-8">

                    <a href="#home"
                    className="text-gray-700 hover:text-violet-700 font-medium">
                        Home                        
                    </a>

                    <a href="#skills"
                    className="text-gray-700 hover:text-violet-700 font-medium">
                        Explore Skills
                    </a>

                    <a href="#join"
                    className="bg-violet-600 text-white py-2.5 rounded-lg hover:text-violet-700 font-medium">
                        Join SkillSwap
                    </a>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;