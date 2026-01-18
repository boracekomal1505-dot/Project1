import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import{ useEffect } from 'react'
import Login from './pages/login.jsx'
import Registration from './pages/Registration.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState("register");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {currentPage === "register" && (
        <Registration onSuccess={() => setCurrentPage("login")} />
      )}

      {currentPage === "login" && !isLoggedIn && (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}

      {isLoggedIn && <h1>Welcome, User 🎉</h1>}
    </div>
  );
}

export default App;