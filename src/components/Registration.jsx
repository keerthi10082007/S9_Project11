import React, { useState } from 'react'
import "./style.css";


const Registration = () => {
const [status, setStatus]= useState("enabled")
const [username,setusername]= useState("")
const [password, setPassword] = useState("")
const [confirmPassword, setConfirmPassword] = useState("")

const btnSubmitClick = () => {
  alert("Registration successful")
}

const btnResetClick = () => {
  alert("Reset successful")
}

const validateUsername = (username) => {
  setStatus(username.length >= 8 ? "valid" : "invalid")
}

const isPasswordMatch = password && confirmPassword && password === confirmPassword

  return (
    <div>
      <table border="2">
        <tr>
          <td>
            <h5>Registration</h5>
          </td>
        </tr>
        <tr>
          <td>
            <input 
              type="text" 
              width="150px" 
              placeholder='Enter user name'
              onChange={(e) => {
                setusername(e.target.value)
                validateUsername(e.target.value)
              }}
              value={username}
            />
          </td>
        </tr>
        <tr>
          <td>
            <input 
              type="password" 
              width="150px" 
              placeholder='Enter password'
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
          </td>
        </tr>
        <tr>
          <td>
            <input 
              type="password" 
              width="150px" 
              placeholder='confirm password'
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
            />
          </td>
        </tr>
        <tr>
          <td>
            <input type="email" width="150px" placeholder='Enter the mail id' />
          </td>
        </tr>
        <tr>
          <td>
            <button disabled={!isPasswordMatch} onClick={btnSubmitClick}>submit</button> &nbsp;
            <button onClick={btnResetClick}>Reset</button>
          </td>
        </tr>
        <tr>
          <td>
            <h5>{username}:::{status}</h5>
          </td>
        </tr>
      </table>
    </div>
  )
}

export default Registration