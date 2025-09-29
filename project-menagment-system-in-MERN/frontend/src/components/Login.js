import React, { Fragment, useEffect, useState } from 'react'
import { Dialog, Transition } from '@headlessui/react'
import BtnPrimary from './BtnPrimary'
import BtnSecondary from './BtnSecondary'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'


const Login = ({ isLoginModalOpen, setLoginModal }) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };
  const navigate = useNavigate()
  const [signup, setSignUp] = useState(false)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    if (!email || !password) {
      setErrorMessage("Please enter both email and password");
      return;
    }
    setLoading(true);
    try {
      let response;
      if (signup == true) {
        response = await axios.post("http://localhost:9000/user", {
          email,
          password,
        });
      } else {
        response = await axios.post("http://localhost:9000/login", {
          email,
          password,
        });
      }

      setLoading(false);
      toast.success(`${signup ? "User Created Successfully" : "Login Successful!"}`)
      // alert(`${signup ? "User Created Successfully" : "Login Successful!"}`);
      sessionStorage.setItem("userid", response?.data?.userId)
      setLoginModal(false)
      console.log(response.data);
    } catch (error) {
      setLoading(false);
      if (error.response) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("An error occurred. Please try again.");
      }
    }
  };

  const cancel = () => {
    setEmail("")
    setPassword("")
    setLoginModal(false)
  }

  const Signup = () => {
    setEmail("")
    setPassword("")
    setSignUp(true)
  }

  return (
    <Transition appear show={isLoginModalOpen} as={Fragment}>
      <Dialog as='div' open={isLoginModalOpen} onClose={() => setLoginModal(false)} className="relative z-50">
        <div className="fixed inset-0 overflow-y-auto">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/30" />
          </Transition.Child>
          <div className="fixed inset-0 flex items-center justify-center p-4 w-screen h-screen">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="rounded-md bg-white w-6/12">

                <Dialog.Title as='div' className={'bg-white shadow px-6 py-4 rounded-t-md text-center sticky top-0'}>
                  {!signup ? (<h1>Login</h1>) : (<h1>Sign up</h1>)}
                </Dialog.Title>
                <form onSubmit={handleSubmit} className='gap-4 px-8 py-4'>
                  <div className='mb-3'>
                    <label htmlFor="title" className='block text-gray-600'>Username</label>
                    <input type="text"
                      name='username'
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className='border border-gray-300 rounded-md w-full text-sm py-2 px-2.5 focus:border-indigo-500 focus:outline-offset-1 focus:outline-indigo-400' placeholder='Username' />
                  </div>
                  <div className='mb-2'>
                    <label htmlFor="Description" className='block text-gray-600'>{signup ? "Create Password" : "Password"}</label>
                    <input type={isPasswordVisible ? "text" : 'password'}
                      name='password'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className='border border-gray-300 rounded-md w-full text-sm py-2 px-2.5 focus:border-indigo-500 focus:outline-offset-1 focus:outline-indigo-400' placeholder='password'></input>
                  </div>
                  <label htmlFor="showPassword" className='flex gap-1 text-gray-600' > <input id="showPassword" type="checkbox" checked={isPasswordVisible} onChange={() => togglePasswordVisibility()} readOnly />Show Password</label>
                  {errorMessage && <div className="error-message">{errorMessage}</div>}
                  <div className='flex justify-end items-center space-x-2 mt-4'>
                    <BtnSecondary onClick={cancel}>Cancel</BtnSecondary>
                    <BtnPrimary>{signup ? "Sign Up" : "Login"}</BtnPrimary>
                  </div>
                  {!signup && <p className='mt-4 text-center'>Don't have an account <span className='text-indigo-600 ' onClick={Signup}>Sign Up</span> </p>}
                </form>

              </Dialog.Panel>
            </Transition.Child>

          </div>
        </div>
      </Dialog>
    </Transition>
  )
}

export default Login