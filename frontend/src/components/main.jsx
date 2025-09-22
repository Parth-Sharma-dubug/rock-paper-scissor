/* eslint-disable no-unused-vars */
import React from 'react'
import Score from './Score'
import { RouterProvider,createBrowserRouter,Link } from 'react-router-dom'
import Body1 from './Body1'
import Body2 from './Body2'
import Rules from './Rules'

const router=createBrowserRouter([
{
    path:"/",
    element:<Body1/>
},
{
    path:"/result",
    element:<Body2/>
},
{
  path:"/rule",
  element:<Rules/>
}
])

function Main() {

  return (
    <div className='container'>
      <Score/>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default Main
