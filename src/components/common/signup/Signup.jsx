import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../signup/Signup.scss';
import { RegisterApi } from '../../../services/Api';
import { storeUserData } from '../../../services/storage';
import Headerpart from '../../Homepage/Headerpart';

const Signup = () => {
  const initialStateErrors = {
    firstname: { required: false },
    phoneno: { required: false },
    email: { required: false },
    password: { required: false },
    custom_error: null
  };

  const [formData, setFormData] = useState({
    firstname: '',
    phoneno: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState(initialStateErrors);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 

 

  const handleSubmit = (e) => {
    e.preventDefault();

    let errors = { ...initialStateErrors };
    let hasError = false;

    
    if (formData.firstname === "") {
      hasError = true;
      errors.firstname.required = 'Username is required';
    }

  
    if (formData.phoneno === "" || formData.phoneno.length !== 10) {
      hasError = true;
      errors.phoneno.required = 'Valid phone number is required';
    }

    
    if (formData.email === "") {
      hasError = true;
      errors.email.required = 'Email is required';
    }

   
    if (formData.password === "" || formData.password.length < 6) {
      hasError = true;
      errors.password.required = 'Password must be at least 6 characters long';
    }

    setErrors({...errors}); // Set errors state
console.log(formData)
    if (!hasError) {
    
      RegisterApi(formData)
        .then((response) => {
          storeUserData(response.data.idToken);
          navigate('/login'); // Navigate only after successful registration
        })
        .catch((err) => {
          if(err.code="ERR_BAD_REQUEST"){
            setErrors({...errors,custom_error:"the account already exist"}) 
         }
          console.log(err);
        });
    }
  };

  return (
    <div>
      <Headerpart/>
      <div className="Signupbg">
        <div className="container SContainer">
          <h2 className="text-center">Registration Form</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="firstname">Username</label>
              <input
                type="text"
                className="form-control"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
              />
              {errors.firstname.required && <span className="error text-danger">{errors.firstname.required}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phoneno">Phone Number</label>
              <input
                type="text"
                className="form-control"
                name="phoneno"
                value={formData.phoneno}
                onChange={handleChange}
              />
              {errors.phoneno.required && <span className="error text-danger">{errors.phoneno.required}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="Email1">Email address</label>
              <input
                type="email"
                className="form-control"
                aria-describedby="emailHelp"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email.required && <span className="error text-danger">{errors.email.required}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="Password">Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password.required && <span className="error text-danger">{errors.password.required}</span>}
            </div>
            {errors.custom_error && <div className="text-danger">{errors.custom_error}</div>}
            <br />
            <button type="submit" className="btn btn-primary" name="create">
              Sign up
            </button>
          </form>

          <div className="mb-5 align-items-center">
            <label className="d-flex gap05 control control--checkbox mb-0 createAccount">
              <span className="caption">If you already have an Account </span>
            </label>
            <a href="/login" className="btn-for-caccs">Click Here</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;

