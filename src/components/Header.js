// src/components/Header.js
import React, { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

export default function Header() {
  const [user, setUser] = useState(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setDropdownOpen(false)
  }

  const getDisplayName = () => {
    if (!user) return 'User'
    
    const email = user.email?.toLowerCase()
    if (email?.includes('22103340') || email?.includes('rakib')) return 'Rakibul'
    
    return user.user_metadata?.full_name || email.split('@')[0]
  }

  const name = getDisplayName()
  const avatarLetter = name.charAt(0).toUpperCase()

  return (
    <header className="header">
      <div className="container">
        <a href="/" className="logo">Shop<span>Kart</span></a>

        <div className="search-bar">
          <input type="text" placeholder="Search for products, brands and more" />
          <button>Search</button>
        </div>

        <div className="auth-section">
          {user ? (
            <div className="user-menu">
              <button
                className="user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                <div className="avatar">{avatarLetter}</div>
                <span>Hi, {name}</span>
              </button>

              {dropdownOpen && (
                <div className="dropdown">
                  <div className="dropdown-header">
                    <div className="name">{name}</div>
                    <div className="email">{user.email}</div>
                  </div>
                  <button className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button 
                className="login-btn" 
                onClick={() => document.getElementById('login-modal').showModal()}
              >
                Login
              </button>
              <button 
                className="signup-btn" 
                onClick={() => document.getElementById('signup-modal').showModal()}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}