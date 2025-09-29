import React, { useState } from 'react';
import Login from "./Login.js";

const Navbar = () => {
  const [isloginModalOpen, setLoginModal] = useState(false);
  return (
    <div className='bg-white shadow h-14 px-4 flex items-center justify-between'>
      <p>Techflow</p>
      <div>
        <ul className='flex items-center justify-between gap-3 cursor-pointer'>
          <li>Home</li>
          <li>Progress</li>
          <li>Team</li>
          <li>Help</li>
        </ul>
      </div>
      <div className='cursor-pointer' onClick={() => setLoginModal(true)}>login</div>
      <Login isLoginModalOpen={isloginModalOpen} setLoginModal={setLoginModal} />
    </div>
  )
}

export default Navbar
