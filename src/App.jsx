import React from 'react';
import { useState } from 'react';
import Input from './pages/Input';
import Counter from './pages/Counter';
import Submit from './pages/Submit';
import { UserContext } from './userContext'
import Navbar from './components/Navbar';
import React from 'react';
import { ThemeProvider } from './ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import React from 'react';
import { AuthProvider } from './AuthContext';
import AuthStatus from './components/AuthStatus';





function App (){
  const username = "Mohamed"; 

  
  return(

    <>
    <div className="p-4">
      {isLoggedIn ? (
        <>
          <h1>Welcome back!</h1>
          <button onClick={logout} className="p-2 bg-red-500 text-white rounded-lg">
            Logout
          </button>
        </>
      ) : (
        <>
          <h1>Please login</h1>
          <button onClick={login} className="p-2 bg-green-500 text-white rounded-lg">
            Login
          </button>
        </>
      )}
    </div>
  );
}














    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>
     <UserContext.Provider value={username}>
      <Navbar />
    </UserContext.Provider>
     <Input />
     <Counter />
     <Submit />
    </>
  );
}
  

        
        
    


    

export default App;