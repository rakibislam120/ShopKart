// src/components/Signup.js
import React, { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signUp({ email, password })
    setLoading(false)
    if (error) alert(error.message)
    else alert('Check your email! Confirmation link sent')
  }

  return (
    <dialog id="signup-modal" style={{ border: 'none', borderRadius: '10px', padding: '30px', width: '400px' }}>
      <h2 style={{ marginBottom: '20px' }}>Sign Up</h2>
      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <input
          type="password"
          placeholder="Password (min 6 char)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: '100%', padding: '12px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ width: '100%', padding: '12px', background: '#fb641b', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          {loading ? 'Loading...' : 'Sign Up'}
        </button>
      </form>
      <br />
      <button onClick={() => document.getElementById('signup-modal').close()} style={{ color: 'red' }}>
        Close
      </button>
    </dialog>
  )
}