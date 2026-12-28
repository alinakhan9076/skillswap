import { useState } from "react";

function SkillForm() {

    const [formData, setFormData] = useState({
        name: "",
        tachSkill: "",
        learnSkill: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData, [name]: value
        }));

        setSubmitted(false);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setSubmitted(true);

        setFormData({
            name: "",
            teachSkill: "",
            learnSkill: "",
        });
    };

    return (
        <section id="join"
        className="bg-white px-6 py-16 md:px-12 lg:px-20">

            <div className="mx-auto max-w-2xl">

                <div className="mb-10 text-center">

                    <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                        Join SkillSwap
                    </h2>

                    <p className="mt-3 text-gray-600">
                        Share your skills and learn something new.
                    </p>
                </div>

                <form onSubmit={handleSubmit}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm md:p-8">

                    <div className="mb-5">
                        <label htmlFor="name"
                        className="mb-2 block font-medium text-gray-800">
                            Your Name
                        </label>

                        <input id="name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200" />
                    </div>

                    <div className="mb-5">
                        <label htmlFor="teachSkill"
                        className="mb-2 block font-medium text-gray-800">
                            Skill You Can Teach
                        </label>

                        <input id="teachSkill"
                        type="text"
                        name="teachSkill"
                        placeholder="Example: Web Development"
                        value={formData.teachSkill}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200" />
                    </div>

                     <div className="mb-6">
                        <label htmlFor="learnSkill"
                        className="mb-2 block font-medium text-gray-800">
                            Skill You Want to Learn
                        </label>

                        <input id="learnSkill"
                        type="text"
                        name="learnSkill"
                        placeholder="Example: Graphic Design"
                        value={formData.learnSkill}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200" />
                    </div>

                    <button type="submit"
                    className="w=full rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700">
                        Submit Request
                    </button>

                    {submitted && (
                        <p className="mt-5 rounded-lg bg-green-100 p-4 text-center font-medium text-green-800"
                        role="status">
                            Thank you! Your skill swap request has been submitted successfully.
                        </p>
                    )}
                </form>

            </div>
        </section>
    );
}

export default SkillForm;