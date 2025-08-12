import React from 'react'
<script src="https://cdn.lordicon.com/lordicon.js"></script>
const Footer = () => {
  return (
    <div className='bg-slate-800 text-white flex flex-col justify-center items-center w-full'>
      <div className='logo font-bold text-white text-2xl '>
        <span className='text-green-500'>&lt;</span>
        <span>Pass</span><span className='text-green-700'>OP/&gt;</span>
      </div>
      <div className='flex justify-center items-center'>
        Create with 
        <img className='p-1' src="icons/heart3.png" alt="" />
         by BHAVESH

      </div>
    </div>
  )
}

export default Footer