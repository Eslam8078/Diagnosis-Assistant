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
                        <input type="text" required/>
                        <label for="">Full Name</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="mail-outline"></ion-icon>
                        <input type="email" required/>
                        <label for="">Email</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="lock-closed-outline"></ion-icon>
                        <input type="password" required/>
                        <label for="">Password</label>
                    </div>
                    <div class="inputbox">
                        <ion-icon name="lock-closed-outline"></ion-icon>
                        <input type="password" required/>
                        <label for="">Confirm Password</label>
                    </div>
                    <Link to={"/Login"} class='Buton'>Register</Link>
                </form>
            </div>
        </div>
    </section>
       
    );
};
export default Register;
