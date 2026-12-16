import React from "react";
import './Register.css';
import { Link } from "react-router-dom";

const Register = () =>{
    return (
        <section class="Log">
        <div class="form-box">
            <div class="form-value">
                <form action="" class="formes">
                    <h2 class="hh2">Register</h2>
                    <div class="inputbox">
                        <ion-icon name="person-outline"></ion-icon>
                        <input type="text" id="register-name" required/>
                        <label htmlFor="register-name">Full Name</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="mail-outline"></ion-icon>
                        <input type="email" id="register-email" required/>
                        <label htmlFor="register-email">Email</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="lock-closed-outline"></ion-icon>
                        <input type="password" id="register-password" required/>
                        <label htmlFor="register-password">Password</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="lock-closed-outline"></ion-icon>
                        <input type="password" id="register-confirm-password" required/>
                        <label htmlFor="register-confirm-password">Confirm Password</label>
                    </div>
                    <Link to={"/Login"} class='Buton'>Register</Link>
                </form>
            </div>
        </div>
    </section>
       
    );
};
export default Register;
