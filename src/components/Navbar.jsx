import React from 'react'
// import "./Navbar.css"
export default function Navbar() {
    let services = ["Home", "About", "Services", "Contact"]
    return (
        // <div style={{ backgroundColor: "red", color: "white" }}>
        <div>
            <nav className='flex justify-between px-20 items-center py-5 bg-purple-500 text-white'>
                <div className='font-bold'>
                    <h1>EDUFLOW</h1>
                </div>
                <ul className='flex gap-20'>
                    {
                        console.log("jv")
                    }
                    {
                        services.map((e, i) => {
                            return <li key={i}>{e}</li>
                        })
                    }
                </ul>
            </nav>
        </div>
    )
}
