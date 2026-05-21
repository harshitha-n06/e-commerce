import { useContext, useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import API from '../services/api'

import { useAuth } from '../context/AuthContext'

function Login() {

  const navigate = useNavigate()

  const { setUser } = useContext(AuthContext)

  const [formData, setFormData] = useState({

    email: '',
    password: ''

  })

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value

    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await API.post(
        '/auth/login',
        formData
      )

      localStorage.setItem(
        'token',
        res.data.token
      )

      localStorage.setItem(
        'user',
        JSON.stringify(res.data.user)
      )

      setUser(res.data.user)

      if (res.data.user.role === 'ADMIN') {

        navigate('/admin')

      }

      else {

        navigate('/')

      }

    }

    catch (error) {

      console.log(error)

      alert('Login failed')

    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h2 className="text-4xl font-bold text-center mb-8">
          Login
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border p-4 rounded-lg"
          />

          <button className="w-full bg-black text-white py-4 rounded-lg">

            Login

          </button>

        </form>

        <p className="text-center mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="ml-2 font-semibold"
          >

            Register

          </Link>

        </p>

      </div>

    </div>

  )

}

export default Login