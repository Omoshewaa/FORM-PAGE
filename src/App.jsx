import './App.css'
import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye } from '@fortawesome/free-solid-svg-icons'
import {faEyeSlash} from '@fortawesome/free-solid-svg-icons'
function App() {
const [password, setPassword] = useState("");
const [name, setName] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [showMessage, setShowMessage] = useState(false);
const [showTextarea, setShowTextarea] = useState("");
const [Icon1, setIcon1] = useState(faEye);
const [inputType1, setInputType1] = useState("password");
const [Icon2, setIcon2] = useState(faEye);
const [inputType2, setInputType2] = useState("password");

 function Handleclick(e){
   e.preventDefault();

   if(password !== "" && confirmPassword !== ""
     && name !== "" && password === confirmPassword) {
      setShowMessage(true);
      setPassword("");
      setName("");
      setConfirmPassword("");
   }
   
   else{
      setShowMessage(false);
   }
}

 function Submitbtn() {
    if(showTextarea !== "") {
      setShowMessage(false);
  }
    else{
        setShowMessage(true);
    }

   const storage =  localStorage.setItem("Storage", JSON.stringify(showTextarea));
    setShowTextarea("");
 }

 function togglePassword1() {
  if(inputType1 === "password") {
    setInputType1("text");
    setIcon1(faEyeSlash);
  }
  else{
    setInputType1("password");
    setIcon1(faEye);
  }
 }

 function togglePassword2() {
  if(inputType2 === "password") {
    setInputType2("text");
    setIcon2(faEyeSlash);
  }
  else{
    setInputType2("password");
    setIcon2(faEye);
  }
 }
 
  return (
    <>
    <div className='form-page'>WELCOME TO FORM PAGE</div>
    <form onSubmit={Handleclick}>
     <div className='form-container'>
      {!showMessage &&( <><label id='text'>Name:</label>
      <input type='text' 
      value={name}
      onChange={(e) =>setName(e.target.value)}
      id='input-text'/> 
     </>)}
     
     
      {!showMessage &&(
      <><label>Password:</label>
      <input type= {inputType1} 
      value = {password} 
       onChange={(e)=> setPassword(e.target.value)}
      />
       <div class ="Icons"> 
     <FontAwesomeIcon icon={Icon1}   
     onClick={togglePassword1}
     />
   </div>
  
      <label>Confirm Password:</label>
      <input type={inputType2} 
      value={confirmPassword}
      onChange={(e) =>setConfirmPassword(e.target.value)}
      />
      <div class ="Icons">
    <FontAwesomeIcon icon={Icon2} 
     onClick={togglePassword2}
     />
    </div>
  </>
    )}
      
      {showMessage && (
      <textarea 
      cols= "20" 
      rows = "3" 
      placeholder='Enter message...' 
      value={showTextarea}
      onChange={(e) => setShowTextarea(e.target.value)}/>
      )}

     {!showMessage && (
      <button>Click me</button>
      )}

      {showMessage && ( 
        <button onClick={Submitbtn}>Submit</button>
      )}
      </div>
    </form>
 </>
  )
}
 
export default App
