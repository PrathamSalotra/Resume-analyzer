import React, { useState } from 'react'
import '../auth.form.scss'
import { Link, useNavigate } from 'react-router-dom'
import {useAuth} from '../hooks/useAuth.js'

const Login = () => {

  const {loading,handlelogin} = useAuth()
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const navigate = useNavigate();

  async function stopformreload(evt){
    evt.preventDefault()
    await handlelogin({email,password})
    navigate('/')
  }
  if(loading){
    return(
      <main><h2>Loading...</h2></main>
    )
  }
  return (
    <main>
      <div className='login-card'>
        <h1>Login</h1>
        <form onSubmit={stopformreload}>
          <div className='input-group'>
            <label htmlFor="email">Email</label>
            <input value={email} onChange={(e)=>{setemail(e.target.value)}} type="email" id='email' name='email' placeholder='Enter your email' />
          </div>
          <div className='input-group'>
            <label htmlFor="password">Password</label>
            <input value={password} onChange={(e)=>{setpassword(e.target.value)}} type="password" id='password' name='password'  placeholder='Enter Password'/>
          </div>
          <button className='button primary-button'>Submit</button>
        </form>
        <p>Create an account? <Link to={"/register"}>Register</Link></p>
      </div>
    </main>
  )
}

export default Login