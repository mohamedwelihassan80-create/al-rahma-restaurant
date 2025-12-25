import React,{useEffect,useRef} from "react";


function Input() {
  const inputRef = useRef(null)

  useEffect(()=> {
  inputRef.current.focus();
  },[]);

  function inputFocus(){
   inputRef.current.focus();
  
  }
  return (

    <>
    <input ref={inputRef} className="bg-blue-400 p-2 border rounded-lg" />
    <button onClick={inputFocus}>Focus Input</button>
    </>

    
  )
}

export default Input;