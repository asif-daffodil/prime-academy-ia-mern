import { useState } from "react";
import { Helmet } from "react-helmet";

const SignUp = () => {
    const [errName, setErrName] = useState("")
    const [errEmail, setErrEmail] = useState("")
    const [errPass, setErrPass] = useState("")

    const habdleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.target)
        const yName = formData.get("yName")
        const email = formData.get("email")
        const pass = formData.get("pass")

        if (!yName) {
            setErrName("Please write your name")
        } else if (!/^[A-Za-z. ]*$/.test(yName)) {
            setErrName("Invalid name formate")
        } else {
            setErrName("")
        }

        if(!email) {
            setErrEmail("Please write your email address")
        } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setErrEmail("Invalid email address")
        } else {
            setErrEmail("")
        }

        if(!pass) {
            setErrPass("Please write your password")
        } else if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(pass)) {
            setErrPass("Invalid password")
        } else {
            setErrPass("")
        }
    }
    return (
        <div className="bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto my-10">
            <Helmet>
                <title>Sign-up</title>
            </Helmet>
            <legend className="fieldset-legend text-2xl">Sign-up</legend>

            <form className="flex flex-col gap-3" onSubmit={habdleSubmit}>
                <div>
                    <label className="label">Your name</label>
                    <input type="text" className="input" placeholder="My awesome page" name="yName" />
                    {errName && (
                        <p className="text-sm text-red-500">{errName}</p>
                    )}
                </div>

                <div>
                    <label className="label">Your email</label>
                    <input type="text" className="input" placeholder="my-awesome-page" name="email" />
                    {errEmail && (
                        <p className="text-sm text-red-500">{errEmail}</p>
                    )}
                </div>

                <div>
                    <label className="label">Your password</label>
                    <input type="text" className="input" placeholder="Name" name="pass" />
                    {errPass && (
                        <p className="text-sm text-red-500">{errPass}</p>
                    )}
                </div>

                <div className="aura w-max">
                    <button className="btn btn-primary">Sing up</button>
                </div>
            </form>
        </div>
    );
};

export default SignUp;