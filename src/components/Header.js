// src/components/Header.js
import React, { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

export default function Header() {
  const [user, setUser] = useState(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
    }
    checkUser()

    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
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
  const avatar = name.charAt(0).toUpperCase()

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
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  background: '#000', color: 'white', padding: '10px 20px',
                  borderRadius: '50px', border: 'none', cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                <div style={{
                  width: '40px', height: '40px', background: '#ff3b30',
                  borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '18px'
                }}>
                  {avatar}
                </div>
                Hi, {name}
              </button>

              {dropdownOpen && (
                <div style={{
                  position: 'absolute', top: '60px', right: 0,
                  background: 'white', minWidth: '240px', borderRadius: '16px',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.2)', overflow: 'hidden'
                }}>
                  <div style={{ padding: '16px 20px', borderBottom: '1px solid #eee' }}>
                    <div style={{ fontWeight: '700' }}>{name}</div>
                    <div style={{ fontSize: '13px', color: '#666' }}>{user.email}</div>
                  </div>
                  <button onClick={handleLogout} style={{
                    width: '100%', padding: '16px 20px', background: '#ff3b30',
                    color: 'white', border: 'none', fontWeight: '700', cursor: 'pointer'
                  }}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button className="login-btn" onClick={() => document.getElementById('login-modal').showModal()}>Login</button>
              <button className="signup-btn" onClick={() => document.getElementById('signup-modal').showModal()}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}