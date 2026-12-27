import { useState } from "react";

function SkillsSection() {

    const [searchTerm, setSearchTerm] = useState("");

    const skills = [
        {
            id: 1,
            name: "Web Development",
            description: "Learn to build websites using modern technologies."
        },
        {
            id: 1,
            name: "Graphic Design",
            description: "Create attractive designs and visual content."
        },
        {
            id: 3,
            name: "Public Speaking",
            description: "Improve communication and presentation skills."
        },
        {
            id: 4,
            name: "Video Editing",
            description: "Learn to edit and create engaging videos."
        },
        {
            id: 5,
            name: "Photography",
            description: "Learn photography techniques and compositon."
        },
        {
            id: 6,
            name: "Digital Marketing",
            description: "Learn online marketing and promotion strategies."
        }
    ];

    const filteredSkills = skills.filter((skill) =>
        
    skill.name.toLowerCase().includes(searchTerm.toLowerCase())
);

return (
    <section id="skills"
    className="bg-gray-50 px-6 py-16 md:px-12 lg:px-20">

        <div className="mx-auto max-w-7xl">

            <div className="mb-10 text-center">

                <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                    Explore Skills
                </h2>

                <p className="mt-3 text-gray-600">
                    Discover new skills and learn from others.
                </p>
            </div>

            <div className="mx-auto mb-10 max-w-xl">

                <input type="text"
                placeholder="Search for a skill..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-5 py-3 text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {filteredSkills.map((skill) => (

                    <div key={skill.id}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                        <h3 className="mb-3 text-xl font-semibold text-gray-900">
                            {skill.name}
                        </h3>

                        <p className="text-sm leading-6 text-gray-600">
                            {skill.description}
                        </p>

                        </div>
                ))}
            </div>

            {filteredSkills.length === 0 && (

                <p className="mt-8 text-center text-gray-600">
                    No skills found. Try another search.
                </p>
            )}
        </div>
    </section>
);
}

export default SkillsSection;