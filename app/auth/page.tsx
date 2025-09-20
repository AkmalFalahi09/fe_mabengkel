"use client"
import { axiosInstance } from '@/lib/api'
import { storeCookie } from '@/lib/client-cookies'
import { useRouter } from 'next/navigation'
import React from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { useFormik } from "formik"
import * as Yup from 'yup'
import Link from 'next/link'

const RegisterPage = () => {
  const router = useRouter()

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      email: Yup.string().email('Invalid email format').required('Email is required'),
      password: Yup.string().min(4, 'Password must be at least 4 characters').required('Password is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        // request ke /register, baseURL sudah di-set di axiosInstance
        const response: any = await axiosInstance.post('/register', values)

        // simpan token & role ke cookie
        storeCookie('token', response.data.token)
        storeCookie('role', response.data.role)

        toast(response.data.message || 'Registration successful', {
          containerId: 'toastRegister',
          type: 'success',
        })

        // redirect ke home setelah 1 detik
        setTimeout(() => router.replace('/'), 1000)
      } catch (error: any) {
        console.error(error)
        toast(error?.response?.data?.message || 'Something went wrong', {
          containerId: 'toastRegister',
          type: 'error',
        })
      } finally {
        setSubmitting(false)
      }
    },
  })

  return (
    <div className="w-screen h-screen text-black bg-cover bg-blue-100 bg-no-repeat bg-center relative">
      <ToastContainer containerId="toastRegister" />

      <div className="w-full h-full flex justify-center items-center p-5 relative z-10">
        <div className="w-full md:w-6/12 lg:w-4/12 rounded-md bg-blue-50 bg-opacity-10 backdrop-blur-xl p-10 flex flex-col items-center">
          <h1 className="font-bold text-blue-500 text-4xl mb-1 uppercase">
            MaBENGKEL
          </h1>
          <p className="text-sm text-black">Register</p>

          <form onSubmit={formik.handleSubmit} className="w-full mt-8 space-y-5">
            <input
              type="text"
              id="name"
              placeholder="Name"
              {...formik.getFieldProps('name')}
              className="w-full p-2 rounded-md bg-transparent border-2 border-black text-black focus:outline-none"
            />
            {formik.touched.name && formik.errors.name && (
              <div className="text-red-500 text-sm">{formik.errors.name}</div>
            )}

            <input
              type="email"
              id="email"
              placeholder="Email"
              {...formik.getFieldProps('email')}
              className="w-full p-2 rounded-md bg-transparent border-2 border-black text-black focus:outline-none"
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-sm">{formik.errors.email}</div>
            )}

            <input
              type="password"
              id="password"
              placeholder="Password"
              {...formik.getFieldProps('password')}
              className="w-full p-2 rounded-md bg-transparent border-2 border-black text-black focus:outline-none"
            />
            {formik.touched.password && formik.errors.password && (
              <div className="text-red-500 text-sm">{formik.errors.password}</div>
            )}

            <div className="flex justify-end">
              <Link href="/login" className="text-sm text-blue-400 hover:underline">
                Sudah punya akun? Login disini
              </Link>
            </div>

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="bg-blue-500 text-black font-semibold w-full py-2 rounded-md hover:bg-blue-300 transition disabled:opacity-50"
            >
              {formik.isSubmitting ? 'Registering...' : 'Register'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
