

import React, { useRef } from "react";

function Submit() {
  // useRef acts as a flag to track if button was clicked
  const hasSubmitted = useRef(false);

  function handleClick() {
    if (hasSubmitted.current) return; 
    console.log("Submitted");
    hasSubmitted.current = true; 
  }

  return (
    <button
      onClick={handleClick}
      className="p-2 bg-blue-400 text-white rounded-lg"
    >
      Submit
    </button>
  );
}

export default Submit;
