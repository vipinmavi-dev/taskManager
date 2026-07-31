import React from "react";
import Style from "../../assets/style/login.module.css";
import { useNavigate } from "react-router";

type User = {
    username?: string,
    id?: string,
    email?: string,
    password?: string
}
type LoginProps = {
    GuestLoginAction: (stateUpdate: (obj: Partial<User>) => void, 
    navigate: (path: string) => void) => Promise<void>;
    stateUpdate: (obj: Partial<User>) => void;
    user: User;
    loginWithCredential: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
    googleSSOLogin: () => void;
}
function Login({GuestLoginAction, stateUpdate, user, loginWithCredential, googleSSOLogin}:LoginProps) {
    const navigate = useNavigate();
    const handleGuestLogin = async () => {
        try {
            await GuestLoginAction(stateUpdate, navigate);
        } catch (error) {
            console.error("Guest login failed:", error);
        }
    }
    return (
        <div className={Style.container}>
            
            <div className={Style.subContainer}>
                <header className={Style.pageHeading}>
                    <h2>Sign In - Work Manager</h2>
                    <span>Sign in to your account to manage your work tickets</span>
                </header>
                <form className={Style.loginForm}>
                    <label for="email">Email</label>
                    <input type="email" placeholder="name@example.com" name="email" id="email" onChange={(e)=>stateUpdate({"email": e.target.value})} value={user?.email} required />
                    <label for="password">Password</label>
                    <input type="password" name="password" placeholder="Enter your password" onChange={(e)=>stateUpdate({"password": e.target.value})} value={user?.password} id="password" required /><br/>
                    <input className={Style.button} type="submit" onClick={(e)=>loginWithCredential(e)} value="Sign In" />
                </form>
                <div className={Style.guestLogin}>
                    <div className={Style.line_with_text}>
                        <span>Or</span>
                    </div>
                    <button onClick={()=>googleSSOLogin()} className={Style.Guest_button}>Login With Google</button>
                    <button onClick={handleGuestLogin} className={Style.Guest_button}>Continue as Guest</button>
                    <p>Don't have an account?<span onClick={()=>navigate("/sign-up")}> Sign Up</span>.</p>
                </div>
            </div>
        </div>
    )
}
export default Login;