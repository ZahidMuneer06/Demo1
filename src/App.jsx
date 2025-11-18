import React from 'react'
import Navbar from './components/Navbar'
import MainContent from './components/MainContent'
import Footer from './components/Footer'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import About from './About'
import Contact from './Contact'
import Services from './services'
import Home from './Home'

const  Approutes = createBrowserRouter([
  {
    path: "/",
    element: <h1>Hello world</h1>
  },
  {
    path: "/Navbar",
    element: <Navbar/>
  },
  {
    path: "/About",
    element: <About/>
  },
  {
    path: "/Contant",
    element: <Contact/>
  },
  {
    path: "/Services",
    element: <Services/>
  },
  {
    path: "/Home",
    element: <Home/>
  }
])


export default function App() {
  return (
    <div>
      <RouterProvider router={Approutes}/>
    </div>
  )
}