import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { LoginApi } from '../../../services/Api';
import '../Login/Login.scss';
import { storeUserData } from '../../../services/storage';
import Headerpart from '../../Homepage/Headerpart';

const Login = () => {
    const navigate = useNavigate();

    const initialStateErrors = {
        email: { required: false },
        password: { required: false },
        custom_error: null
    };

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [errors, setErrors] = useState(initialStateErrors);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

   

    const handleSubmit = (event) => {
        event.preventDefault();

        let errors = { ...initialStateErrors };
        let hasError = false;

        if (formData.email === "") {
            hasError = true;
            errors.email.required = 'Email is required';
        }

        if (formData.password === "" || formData.password.length < 6) {
            hasError = true;
            errors.password.required = 'Password must be at least 6 characters long';
        }

        setErrors({ ...errors });
        console.log(formData)
        if (!hasError) {
             // Log formData here

            // Sending API request
            LoginApi(formData)
                .then((response) => {
                    storeUserData(response.data.idToken);
                    navigate('/'); // Navigate after successful login
                })
                .catch((err) => {
                    if(err.code="ERR_BAD_REQUEST"){
                       setErrors({...errors,custom_error:"invalid credentials"}) 
                    }
                    console.log(err)
                    // setErrors({ ...errors, custom_error: 'Invalid email or password' });
                });
        }
    };


    return (
        <div>
            <Headerpart/>
            <div className="loginbg">
                <div className="Loginc container">
                  
                    <div className='card Lcard shadow'>
                        <div className="Lcard2 card-body d-f justify-content-center">
                            <form onSubmit={handleSubmit}>
                                <div className="card-title text-center border-bottom">
                                    <h2 className="p-3">Login</h2>
                                </div>
                                <div className="mb-3">
                                    <input
                                        type="email"
                                        name="email"
                                        onChange={handleChange}
                                        placeholder='Email'
                                        className="form-control"
                                        id="email"
                                    />
                                    {errors.email.required && <span className="text-danger">{errors.email.required}</span>}
                                </div>
                                <div className="mb-3">
                                    <input
                                        type="password"
                                        name="password"
                                        onChange={handleChange}
                                        placeholder='Password'
                                        className="form-control"
                                        id="password"
                                    />
                                    {errors.password.required && <span className="text-danger">{errors.password.required}</span>}
                                </div>
                                <div className="mb-3">
                                    <input type="checkbox" className="form-check-input" id="remember" />
                                    <label className="form-label"><a> Remember Me</a></label>
                                </div>
                                {errors.custom_error && <div className="text-danger">{errors.custom_error}</div>}
                                <div className="">
                                    <button type="submit">Login</button>
                                </div>
                            </form><br />
                            <div className="mb-5 align-items-center">
                                <label className="d-flex gap05 control control--checkbox mb-0 createAccount">
                                    <span className="caption">If you do not have an Account </span>
                                    <Link to="/signup"> Create Account</Link>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
