import React, { useState } from 'react';
import '../demo/Sidebar.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faAnchor, faHome, faTachometerAlt, faFileUpload, faPhotoVideo, faUsers, faMoneyCheckAlt, faCogs, faUser, faSignOutAlt, faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import img1 from '../../assets/img/logo.png';

const Sidebar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState({
        media: false,
        users: false,
        payments: false,
    });
    const [isDarkMode, setIsDarkMode] = useState(false); // State for dark/light mode

    const toggleDropdown = (dropdown) => {
        setIsDropdownOpen((prev) => ({
            ...prev,
            [dropdown]: !prev[dropdown],
        }));
    };

    const mobileScreen = window.matchMedia("(max-width: 990px)");

    const toggleMenu = () => {
        if (mobileScreen.matches) {
            document.querySelector('.dashboard-nav').classList.toggle('mobile-show');
        } else {
            document.querySelector('.dashboard').classList.toggle('dashboard-compact');
        }
    };

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode); // Toggle between dark and light mode
    };

    return (
        <div className={`d-flex flex-column  dashboard ${isDarkMode ? 'dark-mode' : 'light-mode'}`}>
            <div className="dashboard-nav">
                <header>
                    <a href="#!" className="menu-toggle" onClick={toggleMenu}>
                        <FontAwesomeIcon icon={faBars} />
                    </a>
                    <a href="#" className="brand-logo">
                        <FontAwesomeIcon icon={faAnchor} /> <span>TST</span>
                    </a>
                    <button className="theme-toggle-btn" onClick={toggleTheme}>
                        <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} />
                    </button>
                </header>
                <nav className="dashboard-nav-list">
                    <a href="#" className="dashboard-nav-item"><FontAwesomeIcon icon={faHome} /> Home</a>
                    <a href="#" className="dashboard-nav-item active"><FontAwesomeIcon icon={faTachometerAlt} /> Dashboard</a>
                    <a href="#" className="dashboard-nav-item"><FontAwesomeIcon icon={faFileUpload} /> Upload</a>

                    <div className={`dashboard-nav-dropdown ${isDropdownOpen.media ? 'show' : ''}`}>
                        <a href="#!" className="dashboard-nav-item dashboard-nav-dropdown-toggle" onClick={() => toggleDropdown('media')}>
                            <FontAwesomeIcon icon={faPhotoVideo} /> Media
                        </a>
                        <div className="dashboard-nav-dropdown-menu">
                            <a href="#" className="dashboard-nav-dropdown-item">All</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Recent</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Images</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Video</a>
                        </div>
                    </div>

                    <div className={`dashboard-nav-dropdown ${isDropdownOpen.users ? 'show' : ''}`}>
                        <a href="#!" className="dashboard-nav-item dashboard-nav-dropdown-toggle" onClick={() => toggleDropdown('users')}>
                            <FontAwesomeIcon icon={faUsers} /> Users
                        </a>
                        <div className="dashboard-nav-dropdown-menu">
                            <a href="#" className="dashboard-nav-dropdown-item">All</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Subscribed</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Non-subscribed</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Banned</a>
                            <a href="#" className="dashboard-nav-dropdown-item">New</a>
                        </div>
                    </div>

                    <div className={`dashboard-nav-dropdown ${isDropdownOpen.payments ? 'show' : ''}`}>
                        <a href="#!" className="dashboard-nav-item dashboard-nav-dropdown-toggle" onClick={() => toggleDropdown('payments')}>
                            <FontAwesomeIcon icon={faMoneyCheckAlt} /> Payments
                        </a>
                        <div className="dashboard-nav-dropdown-menu">
                            <a href="#" className="dashboard-nav-dropdown-item">All</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Recent</a>
                            <a href="#" className="dashboard-nav-dropdown-item">Projections</a>
                        </div>
                    </div>

                    <a href="#" className="dashboard-nav-item"><FontAwesomeIcon icon={faCogs} /> Settings</a>
                    <a href="#" className="dashboard-nav-item"><FontAwesomeIcon icon={faUser} /> Profile</a>
                    <div className="nav-item-divider"></div>
                    <a href="#" className="dashboard-nav-item"><FontAwesomeIcon icon={faSignOutAlt} /> Logout</a>
                </nav>
            </div>

            <div className="dashboard-app">
                <header className="dashboard-toolbar">
                    <a href="#!" className="menu-toggle" onClick={toggleMenu}>
                        <FontAwesomeIcon icon={faBars} />
                    </a>
                </header>
                <div className="dashboard-content">
                    <div className="container w-50">
                        <div className="card">
                            <div className="card-header">
                                <h1>Welcome back Jim</h1>
                            </div>
                            <div className="card-body">
                                <p>Your account type is: Administrator</p>
                            </div>
                        </div>
                        <div className="card">
                            <div className="card-header">
                                <h1>Welcome back Jim</h1>
                            </div>
                            <div className="card-body">
                                <p>Your account type is: Administrator</p>
                            </div>
                        </div>
                        
                        <div className="card">
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit...</p>
                            <img src={img1} className="img-fluid w-50 h-50" alt="" />
                        </div>

                    </div>
                </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><h1>hello</h1><path fill="#443ea2" fillOpacity="1" d="M0,160L30,170.7C60,181,120,203,180,202.7C240,203,300,181,360,186.7C420,192,480,224,540,202.7C600,181,660,107,720,85.3C780,64,840,96,900,101.3C960,107,1020,85,1080,74.7C1140,64,1200,64,1260,74.7C1320,85,1380,107,1410,117.3L1440,128L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"></path></svg>
        </div>
    );
};

export default Sidebar;
