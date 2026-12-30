function Footer() {
    return (
        <footer className="bg-gray-900 px-6 py-10 text-white">

            <div className="mx-auto max-w-7xl">

                <div className="flex flex-col items-center justify-between gap-6 border-b border-gray-700 pb-8 md:flex-row">

                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold text-violet-400">
                            SkillSwap
                        </h2>

                        <p className="mt-2 text-sm text-gray-400">
                            Share your skills and learn something new.
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm">

                        <a href="home"
                        className="text-gray-300 transition hover:text-violet-400">
                            Home
                        </a>

                        <a href="skills"
                        className="text-gray-300 transition hover:text-violet-400">
                            Explore Skills
                        </a>

                        <a href="join"
                        className="text-gray-300 transition hover:text-violet-400">
                            join SkillSwap
                        </a>
                    </div>
                </div>

                <div className="pt-6 text-center text-sm text-gray-400">
                    <p>
                         © {new Date().getFullYear()} SkillSwap. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;