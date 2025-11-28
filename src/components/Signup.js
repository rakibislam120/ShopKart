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

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      alert(error.message)
    } else {
      alert('Check your email! We sent you a confirmation link.')
      document.getElementById('signup-modal').close()
    }
  }

  const closeModal = () => {
    document.getElementById('signup-modal').close()
  }

  return (
    <dialog id="signup-modal" className="auth-modal">
      <div className="modal-header">
        <h2>Create Account</h2>
        <button className="close-btn" onClick={closeModal}>
          ×
        </button>
      </div>

      <form onSubmit={handleSignup} className="auth-form">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
        />

        <input
          type="password"
          placeholder="Password (min. 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
      </form>
    </dialog>
  )
}