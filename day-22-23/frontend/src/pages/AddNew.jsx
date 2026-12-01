import axios from "axios";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const inputClassName = "mt-1 block h-9 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-950 shadow-xs placeholder:text-neutral-500 focus-visible:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 aria-invalid:border-red-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50 dark:placeholder:text-neutral-500 dark:focus-visible:border-neutral-500 dark:focus-visible:outline-zinc-50 dark:aria-invalid:border-red-500";

const AddNew = () => {
    const [sName, setSname] = useState("");
    const [sEmail, setSemail] = useState("");
    const [gender, setGender] = useState("");
    const [skills, setSkills] = useState([]);
    const [errors, setErrors] = useState({ sName: "", sEmail: "", gender: "", skills: "" });
    const [submissionError, setSubmissionError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSkillChange = (event) => {
        const { value, checked } = event.target;

        if (checked) {
            setSkills((previousSkills) => [...previousSkills, value]);
        } else {
            setSkills((previousSkills) => previousSkills.filter((skill) => skill !== value));
        }
        setErrors((previousErrors) => ({ ...previousErrors, skills: "" }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const emailInput = event.currentTarget.elements.namedItem("sEmail");
        const nextErrors = {
            sName: sName.trim() ? "" : "Please provide student name",
            sEmail: !sEmail.trim()
                ? "Please provide student email"
                : emailInput.validity.typeMismatch
                    ? "Please provide a valid email address"
                    : "",
            gender: gender ? "" : "Please select student gender",
            skills: skills.length ? "" : "Please select at least one skill",
        };

        setErrors(nextErrors);
        if (Object.values(nextErrors).some(Boolean)) {
            return;
        }

        setIsSubmitting(true);
        setSubmissionError("");

        try {
            await axios.post("http://localhost:3000/students", {
                sName: sName.trim(),
                sEmail: sEmail.trim(),
                gender,
                skills,
            });

            setSname("");
            setSemail("");
            setGender("");
            setSkills([]);
            setErrors({ sName: "", sEmail: "", gender: "", skills: "" });
            toast.success("Student added successfully.");
        } catch (error) {
            setSubmissionError(error instanceof Error ? error.message : "Could not save student.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const clearSubmissionFeedback = () => {
        setSubmissionError("");
    };

    return (
        <main className="relative isolate overflow-hidden bg-white px-4 py-16 md:px-8 md:py-24 dark:bg-neutral-950">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="mx-auto max-w-7xl">
                <header className="mb-7 max-w-md text-left">
                    <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                        <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                        Student directory
                    </span>
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-neutral-50">Add a student</h1>
                    <p className="mt-2 max-w-md text-sm/6 text-neutral-600 dark:text-neutral-400">Create a student profile and keep their details organized.</p>
                </header>

                <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
                    <div className="max-w-md">
                        <form noValidate onChange={clearSubmissionFeedback} onSubmit={handleSubmit} className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-neutral-950/5 ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:shadow-black/20 dark:ring-neutral-800">
                            <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50/70 px-4 py-4 sm:px-5 dark:border-neutral-800 dark:bg-neutral-800/30">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-neutral-700 shadow-xs ring-1 ring-neutral-950/10 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-neutral-800">
                                    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <circle cx="12" cy="8" r="4" />
                                        <path d="M20 21a8 8 0 0 0-16 0" />
                                    </svg>
                                </span>
                                <div>
                                    <h2 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">Student details</h2>
                                    <p className="mt-0.5 text-sm text-neutral-600 dark:text-neutral-400">Personal information and skills</p>
                                </div>
                            </div>

                            <div className="space-y-5 p-4 sm:p-5">
                                {submissionError && (
                                    <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
                                        {submissionError}
                                    </p>
                                )}
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="sName" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">Student name</label>
                                    <input
                                        type="text"
                                        className={inputClassName}
                                        id="sName"
                                        name="sName"
                                        value={sName}
                                        aria-invalid={Boolean(errors.sName)}
                                        aria-describedby={errors.sName ? "sName-error" : undefined}
                                        onChange={(event) => {
                                            setSname(event.target.value);
                                            setErrors((previousErrors) => ({ ...previousErrors, sName: "" }));
                                        }}
                                        placeholder="e.g. Amina Rahman"
                                    />
                                    {errors.sName && (
                                        <p id="sName-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                                            {errors.sName}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="sEmail" className="block text-sm font-medium text-neutral-950 dark:text-neutral-50">Student email</label>
                                    <input
                                        type="email"
                                        className={inputClassName}
                                        id="sEmail"
                                        name="sEmail"
                                        value={sEmail}
                                        aria-invalid={Boolean(errors.sEmail)}
                                        aria-describedby={errors.sEmail ? "sEmail-error" : undefined}
                                        onChange={(event) => {
                                            setSemail(event.target.value);
                                            setErrors((previousErrors) => ({ ...previousErrors, sEmail: "" }));
                                        }}
                                        placeholder="student@example.com"
                                    />
                                    {errors.sEmail && (
                                        <p id="sEmail-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                                            {errors.sEmail}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <fieldset
                                className="min-w-0"
                                aria-invalid={Boolean(errors.gender)}
                                aria-describedby={errors.gender ? "gender-error" : undefined}
                            >
                                <legend className="text-sm font-medium text-neutral-950 dark:text-neutral-50">Gender</legend>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {["Male", "Female"].map((option) => (
                                        <label key={option} className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 px-2.5 text-sm text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-800/50">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value={option}
                                                checked={gender === option}
                                                onChange={(event) => {
                                                    setGender(event.target.value);
                                                    setErrors((previousErrors) => ({ ...previousErrors, gender: "" }));
                                                }}
                                                className="size-4 accent-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:accent-zinc-50 dark:focus-visible:outline-zinc-50"
                                            />
                                            {option}
                                        </label>
                                    ))}
                                </div>
                                {errors.gender && (
                                    <p id="gender-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                                        {errors.gender}
                                    </p>
                                )}
                            </fieldset>

                            <fieldset
                                className="min-w-0"
                                aria-invalid={Boolean(errors.skills)}
                                aria-describedby={errors.skills ? "skills-error" : undefined}
                            >
                                <legend className="text-sm font-medium text-neutral-950 dark:text-neutral-50">Skills</legend>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {["HTML", "CSS", "JS"].map((skill) => (
                                        <label key={skill} className="flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 px-2.5 text-sm text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-800/50">
                                            <input
                                                type="checkbox"
                                                name="skills"
                                                value={skill}
                                                checked={skills.includes(skill)}
                                                onChange={handleSkillChange}
                                                className="size-4 cursor-pointer rounded-sm border-neutral-500 accent-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:accent-zinc-50 dark:focus-visible:outline-zinc-50"
                                            />
                                            {skill}
                                        </label>
                                    ))}
                                </div>
                                {errors.skills && (
                                    <p id="skills-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                                        {errors.skills}
                                    </p>
                                )}
                            </fieldset>
                                    </div>

                                    <div className="flex justify-start border-t border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-800/30">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-zinc-950 px-3 text-sm font-medium whitespace-nowrap text-white shadow-xs transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
                                        >
                                            <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
                                            {isSubmitting ? "Saving..." : "Add student"}
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <figure className="relative aspect-video overflow-hidden rounded-3xl bg-neutral-100 shadow-lg ring-1 ring-neutral-950/10 lg:aspect-auto dark:bg-neutral-800 dark:ring-neutral-800">
                                <img
                                    src="https://readymadeui.com/images/gallery-img-5.webp"
                                    alt="A person working on a laptop at an outdoor table beside a cup of coffee"
                                    className="absolute inset-0 size-full object-cover"
                                />
                                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-neutral-950/80 via-neutral-950/40 to-transparent px-6 pb-6 pt-16 text-white">
                                    <p className="text-lg font-semibold tracking-tight">Every student, one organized place</p>
                                    <p className="mt-1 text-sm text-neutral-100">Keep student profiles and skills together.</p>
                                </figcaption>
                            </figure>
                        </div>
            </div>
        </main>
    );
};

export default AddNew;
