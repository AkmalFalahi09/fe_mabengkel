"use client"
import { axiosInstance } from '@/lib/api'
import { storeCookie } from '@/lib/client-cookies'
import { useRouter } from 'next/navigation'
import React from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { useFormik } from "formik"
import * as Yup from 'yup'
import Link from 'next/link'

const LoginPage = () => {
  const router = useRouter()

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().required('Email is required'),
      password: Yup.string().required('Password is required'),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response: any = await axiosInstance.post('/login', {
          email: values.email,
          password: values.password
        })

        storeCookie('token', response.data.token)
        storeCookie('role', response.data.role)

        toast(response.data.message, {
          containerId: 'toastLogin',
          type: 'success',
        })

        if (response.data.role === 'ADMIN') {
          setTimeout(() => router.replace('/Admin'), 1000)
        } else {
          setTimeout(() => router.replace('/User'), 1000)
        }
      } catch (error: any) {
        console.log(error)
        toast(error?.response?.data?.message || 'Something went wrong', {
          containerId: 'toastLogin',
          type: 'error',
        })
      } finally {
        setSubmitting(false)
      }
    },
  })

  return (
    <div className="w-screen h-screen text-black-200 bg-cover bg-blue-100 bg-no-repeat bg-center relative">
      <ToastContainer containerId={'toastLogin'} />
      <div className="w-full h-full flex justify-center items-center p-5 relative z-10">
        <div className="w-full md:w-6/12 lg:w-4/12 rounded-md bg-blue-50 bg-opacity-10 backdrop-blur-xl p-10 flex flex-col items-center">
          <h1 className="font-bold text-blue-500 text-4xl mb-1 uppercase">
            MaBENGKEL
          </h1>
          <p className="text-sm text-black">Login</p>

          <form onSubmit={formik.handleSubmit} className="w-full mt-8 space-y-5">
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
              <Link href="/auth" className="text-sm text-blue-400 hover:underline">
                Belum punya akun? Daftar disini
              </Link>
            </div>

            <button
              type="submit"
              disabled={formik.isSubmitting}
              className="bg-blue-500 text-black font-semibold w-full py-2 rounded-md hover:bg-blue-300 transition disabled:opacity-50"
            >
              {formik.isSubmitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
