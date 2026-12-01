import { useForm } from "react-hook-form";
import { Link } from "react-router";

const SignUp = () => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm()

    const onSubmit = (data) => {
        console.log(data);
        reset();
    }

    const inputClass = (hasError) =>
        `mt-2 h-12 w-full rounded-xl border bg-white px-4 text-sm text-neutral-950 outline-none transition duration-150 placeholder:text-neutral-400 focus:ring-4 ${hasError
            ? "border-red-400 focus:border-red-500 focus:ring-red-100"
            : "border-neutral-200 focus:border-neutral-950 focus:ring-neutral-100"
        }`;

    return (
        <div className="relative overflow-hidden bg-[#f7f7f5] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
            <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
                <div className="absolute left-[-8rem] top-[-10rem] size-[24rem] rounded-full bg-amber-100 blur-3xl" />
                <div className="absolute bottom-[-12rem] right-[-8rem] size-[28rem] rounded-full bg-sky-100 blur-3xl" />
            </div>

            <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white shadow-[0_24px_80px_-32px_rgba(0,0,0,0.28)] lg:grid-cols-[0.82fr_1.18fr]">
                <aside className="relative hidden overflow-hidden bg-neutral-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute -right-20 -top-20 size-64 rounded-full border border-white/10" />
                    <div className="absolute -bottom-28 -left-24 size-72 rounded-full border border-white/10" />

                    <div className="relative">
                        <Link to="/" className="inline-flex items-center gap-2 rounded-md text-sm font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                            <span className="flex size-8 items-center justify-center rounded-lg bg-white text-neutral-950">
                                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                                    <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                                </svg>
                            </span>
                            Prime Academy
                        </Link>
                    </div>

                    <div className="relative my-16">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-400">Join the community</p>
                        <h2 className="max-w-sm text-4xl font-semibold leading-[1.08] tracking-tight">Everything you need to start learning.</h2>
                        <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-300">Create your account and keep every academic detail organized in one place.</p>
                    </div>

                    <div className="relative space-y-3">
                        {["Simple account setup", "Secure student records", "Access from any device"].map((benefit) => (
                            <div key={benefit} className="flex items-center gap-3 text-sm text-neutral-300">
                                <span className="flex size-5 items-center justify-center rounded-full bg-white/10 text-white">
                                    <svg className="size-3" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="m5 10 3 3 7-7" />
                                    </svg>
                                </span>
                                {benefit}
                            </div>
                        ))}
                    </div>
                </aside>

                <main className="p-6 sm:p-10 lg:p-12">
                    <div className="mx-auto max-w-lg">
                        <div className="mb-8">
                            <p className="text-sm font-medium text-neutral-500">Create account</p>
                            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-neutral-950">Sign up</h1>
                            <p className="mt-2 text-sm text-neutral-500">Already have an account? <Link to="/sign-in" className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950">Sign in</Link></p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} noValidate>
                            <div className="mb-5">
                                <label htmlFor="name" className="text-sm font-medium text-neutral-800">Full name</label>
                                <input id="name" type="text" placeholder="Enter your full name" autoComplete="name" className={inputClass(errors.name)} {...register("name", {
                                    required: "Please provide your name",
                                    minLength: { value: 3, message: "Name must be at least 3 characters" },
                                    validate: (value) => {
                                        if (/[^a-zA-Z]/.test(value)) return "Name should not contain numbers or special characters";
                                        return true;
                                    }
                                })} />
                                {errors.name && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.name.message}</p>}
                            </div>

                            <div className="mb-5">
                                <label htmlFor="email" className="text-sm font-medium text-neutral-800">Email address</label>
                                <input id="email" type="email" placeholder="you@example.com" autoComplete="email" className={inputClass(errors.email)} {...register("email", {
                                    required: "Please provide your email",
                                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Please provide a valid email" }
                                })} />
                                {errors.email && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.email.message}</p>}
                            </div>

                            <fieldset className="mb-5">
                                <legend className="text-sm font-medium text-neutral-800">Gender</legend>
                                <div className="mt-2 grid grid-cols-2 gap-3">
                                    {["male", "female"].map((gender) => (
                                        <label key={gender} htmlFor={gender} className="flex h-12 cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 px-4 text-sm text-neutral-700 transition hover:border-neutral-400 has-[:checked]:border-neutral-950 has-[:checked]:bg-neutral-950 has-[:checked]:text-white">
                                            <input type="radio" value={gender} id={gender} className="size-4 accent-neutral-950" {...register("gender", { required: "Please select your gender" })} />
                                            <span className="capitalize">{gender}</span>
                                        </label>
                                    ))}
                                </div>
                                {errors.gender && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.gender.message}</p>}
                            </fieldset>

                            <div className="mb-5">
                                <label htmlFor="password" className="text-sm font-medium text-neutral-800">Password</label>
                                <input id="password" type="password" placeholder="Create a strong password" autoComplete="new-password" className={inputClass(errors.password)} {...register("password", {
                                    required: "Please provide your password",
                                    pattern: {
                                        value: /^(?=.*[A-Z])(?=.*[!@#$&*])(?=.*[0-9]).{8,}$/,
                                        message: "Use 8+ characters with an uppercase letter, number, and special character"
                                    }
                                })} />
                                {errors.password && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.password.message}</p>}
                            </div>

                            <div className="mb-6">
                                <label htmlFor="tnc" className="flex cursor-pointer items-start gap-3 text-sm leading-5 text-neutral-600">
                                    <input type="checkbox" id="tnc" className="mt-0.5 size-4 rounded border-neutral-300 accent-neutral-950" {...register("tnc", { required: "Please agree to the terms and conditions" })} />
                                    <span>I agree to the <Link to="/terms-n-condition" className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950">Terms &amp; Conditions</Link></span>
                                </label>
                                {errors.tnc && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.tnc.message}</p>}
                            </div>

                            <button type="submit" className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white shadow-sm transition duration-150 hover:bg-neutral-800 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950">
                                Create account
                                <svg className="ml-2 size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M4 10h12M11 5l5 5-5 5" />
                                </svg>
                            </button>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default SignUp;