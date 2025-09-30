import React, { useState, useEffect } from 'react';
import '../Profile/Profile.scss';
import pimg from '../../../assets/img/profile.jpg';
import Image from 'react-bootstrap/Image';
import Headerpart from '../../Homepage/Headerpart';
import { UpdateProfile, UserDetailApi } from '../../../services/Api';
import { isAuthenticated } from '../../../services/Auth';
import { Navigate } from 'react-router-dom';
import { Toaster, Position } from '@blueprintjs/core';

 // Importing APIs
 const AppToaster = Toaster.create({ position: Position.TOP });
const Profile = () => {
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    password: '',
    localId: '',
  photoUrl:""
  });

   // Handle form input change
   const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value
    });
  };

  
  useEffect(() => {
    UserDetailApi().then((response) => {
      console.log(response)
      setUserData({
        fullName: response.data.users[0].displayName ,
        email: response.data.users[0].email ,
        password:response.data.users[0].password, 
        localId:response.data.users[0].localId,
      });
    }).catch((error) => {
      console.error('Error fetching user details:', error);
    });
  }, []);

 
  // Handle profile update

const handleSaveChanges = () => {
  UpdateProfile(userData)
    .then((response) => {
      AppToaster.show({ message: 'Profile updated successfully', intent: 'success' });
   
      console.log('Profile updated successfully:', response);
    })
    .catch((error) => {
      AppToaster.show({ message: 'Error updating profile', intent: 'danger' });
      console.error('Error updating profile:', error);
      
    });
};

  if(!isAuthenticated()){
    return <Navigate to="/login"/>
        }

  return (
    <div>
      
      <div className="profileC container-fluid" style={{ height: '100vh', padding: '0' }}>
      <Headerpart />
        <div className="align-items-center d-flex justify-content-center bg-info" style={{ height: '100%' }}>
          <div className="col-md-9 bg-light">
            <div className="container content clearfix">
              <h2 className="mt-5 mb-5 text-center">Profile Settings</h2>
              <div className="row p-5" style={{ height: '100%' }}>
                <div className="col-md-3">
                  <div className="d-inline">
                    <Image
                      src={pimg}
                      roundedCircle
                      width="150"
                      height="150"
                      alt="Profile"
                    />
                    <br />
                    <p className="pl-2 mt-2">
                      <a href="#" className="btn" style={{ color: '#8f9096', fontWeight: 600 }}>
                        Edit Picture
                      </a>
                    </p>
                  </div>
                </div>

                <div className="col-md-9">
                  <div className="container">
                    <form>
                      <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input
                          type="text"
                          className="form-control w-70"
                          id="fullName"
                          name="fullName"
                          value={userData.fullName}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                          type="email"
                          className="form-control w-70"
                          id="email"
                          name="email"
                          value={userData.email}
                          readOnly
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="pass">Password</label>
                        <input
                          type="password"
                          className="form-control w-70"
                          id="pass"
                          name="password"
                          value={userData.password}
                          onChange={handleInputChange}
                          
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="phoneno">Phone Number</label>
                        <input
                          type="text"
                          className="form-control w-70"
                          id="phoneno"
                          name="Phoneno"
                          value={userData.localId}
                          onChange={handleInputChange}
                          disabled
                        />
                      </div>

                      <div className="row mt-5">
                        <div className="col">
                          <button type="button" className="btn btn-primary btn-block"  onClick={handleSaveChanges}>
                            Save Changes
                          </button>
                        </div>

                        <div className="col">
                          <button type="button" className="btn btn-default btn-block">
                            Cancel
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
