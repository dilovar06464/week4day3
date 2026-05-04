import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import About from './pages/About'
import Blog from './pages/Blog'
import Bye from './pages/Bye'
import Contact from './pages/Contact'
import Home from './pages/Home'

export default function App() {
  let route =createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          path:'/about',
          element:<About/>
        },
        {
          path:'/blog',
          element:<Blog/>
        },
        {
          path:'/bye',
          element:<Bye/>
        },
        {
          path:'/contact',
          element:<Contact/>
        },
        {
          path:'/home',
          element:<Home/>
        }
      ]
  }
])
  return (
    <div>
      <RouterProvider router={route}/>
    </div>
  )
}
