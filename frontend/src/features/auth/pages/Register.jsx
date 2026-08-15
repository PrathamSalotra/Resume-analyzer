import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

const Register = () => {
  const {loading,handleregister} = useAuth()
  const navigate = useNavigate()
  const [username, setusername] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')

  async function stopformreload(evt){
    evt.preventDefault()
    await handleregister({username,email,password})
    navigate('/')
  }
  if(loading){
      return (
        <main><h2>Loading</h2></main>
      )
    }
  return (
    <main>
      <div className='login-card'>
        <h1>Register</h1>
        <form onSubmit={stopformreload}>
          <div className='input-group'>
            <label htmlFor="username">Username</label>
            <input value={username} onChange={(e)=>{setusername(e.target.value)}} type="text" id='username' name='username' placeholder='Enter your Username' />
          </div>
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
        <p>Already have an account? <Link to={"/login"}>Login</Link></p>
      </div>
    </main>
  )
}

export default Register