import React from 'react'
import Homepart from '../Homepage/Homepart'
import Slider from '../Homepage/Slider'
import Footer from '../Homepage/Footer'
import Headerpart from '../Homepage/Headerpart'
import Cart from '../Homepage/Cart'


const Home = () => {

    
    return (
        <div>
            <Headerpart/>
            <Homepart />
            <Slider />
            <Cart/>
            <Footer />
        </div>
    )
}

export default Home

