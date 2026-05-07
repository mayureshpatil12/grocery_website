import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className='d-flex align-items-center  justify-content-evenly m-3'>
      <div>
      <h1 className='text-success'>KALWA MART</h1>
      <p className='ms-5'><i>Buy anything,everything at the lowest cost</i></p>
      </div>
      <img style={{width:"900px", height:"700px"}} src="https://cdn.pixabay.com/photo/2022/08/01/07/59/vegetables-7357585_1280.png" alt="" />
    </div>
  )
}
