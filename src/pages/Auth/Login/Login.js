import React from "react";
import './Login.css';
import { Link } from "react-router-dom";

const Login = () =>{
    return (
        <section class="Log">
        <div class="form-box">
            <div class="form-value">
                <form action="" class="formes">
                    <h2 class="hh2">Login</h2>
                    <div class="inputbox">
                        <ion-icon name="mail-outline"></ion-icon>
                        <input type="email" id="login-email" required/>
                        <label htmlFor="login-email">Email</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="lock-closed-outline"></ion-icon>
                        <input type="password" id="login-password" required/>
                        <label htmlFor="login-password">Password</label>
                    </div>
                    <div class="forget">
                        <label for=""><input type="checkbox"/>Remember Me </label>
                      
                    </div>
                    <Link to={"/"} class='Buton'>Login</Link>
                    <div class="register">
                        <p>Don't have a account? <Link to={"/Register"}>Register</Link></p>
                    </div>
                </form>
            </div>
        </div>
    </section>
       
    );
};
export default Login;