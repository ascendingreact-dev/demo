import React from 'react'
import { useState } from 'react'
import cimg from "../../assets/img/p1.jpg"
const Demo = () => {
    const [count,setCount]=useState(0);
    const increment=()=>{
        setCount(count+1);
    }
    const decrement=()=>{
        setCount(count-1);
    }
    return (
        <div style={{ width: '100', background: 'lightblue' }}>
            <div className="container">
                <div>
                    <div>
                        <div>

                            <p>Hello world </p>
                            <h2>count of click: {count}</h2>
                            <div className="container d-flex flex-row p-5 ">
                                <div className="card p-3">
                                    <div className="card-item">
                                        <h1>FRUITES</h1>
                                    </div>
                                    <div className="card item">
                                        <img  src={cimg} alt="" />
                                    </div>
                                    <button onClick={increment}>click</button>
                                    <div className="card-item">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus tempore consequatur illum nesciunt perferendis amet repellat rerum aperiam saepe fugiat suscipit neque, porro error nulla molestiae placeat tempora corporis nihil.</p>
                                    </div>
                                </div>
                                <div className="item m-5">
                                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id nisi rem, voluptate error nobis obcaecati! Iste cum labore obcaecati debitis tempore numquam natus, minima doloribus repudiandae ex voluptatum expedita nulla.</p>
                                </div>
                            </div>
                            <div className="container">
                                <div className="row justify-content-md-center">
                                    <div className="col col-6 ">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                    <div className="col-6 ">
                                       
                                        <img className="img-fluid" src={cimg} alt="" />
                                        <button onClick={decrement}>click</button>
                                        <img className="img-fluid" src={cimg} alt="" />
                                    </div>

                                    <div className="col-md-auto">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                    <div className="col col-sm-6">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                </div>
                                <div className="row justify-content-md-center">
                                    <div className="col col-6 ">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                    <div className="col-6 ">
                                        <img className="img-fluid" src={cimg} alt="" />
                                        <img className="img-fluid" src={cimg} alt="" />
                                    </div>

                                    <div className="col-md-auto">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                    <div className="col col-sm-6">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                    <div className="col-md-auto">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                    <div className=" col-8 ">
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique nihil iure distinctio, ipsa maiores culpa cumque minima delectus ducimus, aperiam possimus illo, debitis velit inventore architecto dolorum optio ratione dicta.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#000b76" fillOpacity="1" d="M0,160L30,170.7C60,181,120,203,180,202.7C240,203,300,181,360,186.7C420,192,480,224,540,202.7C600,181,660,107,720,85.3C780,64,840,96,900,101.3C960,107,1020,85,1080,74.7C1140,64,1200,64,1260,74.7C1320,85,1380,107,1410,117.3L1440,128L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"></path></svg>
        </div>
    )
}

export default Demo
