import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Formik, Field, Form } from 'formik';
import * as Yup from 'yup';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Too Short!').required('Required'),
});

const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (values: { email: string; password: string }) => {
    try {
      // Mock API call
      console.log(values);
      router.push('/dashboard');
    } catch (e) {
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Login - Enterprise Application</title>
      </Head>
      <Header />
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-2xl font-bold text-center mb-8">Login</h1>
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="max-w-md mx-auto bg-white p-6 rounded-md shadow-md">
              {error && <p className="text-red-600 mb-4">{error}</p>}
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700">Email</label>
                <Field name="email" type="email" className="w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" />
                {errors.email && touched.email ? <div className="text-red-600">{errors.email}</div> : null}
              </div>
              <div className="mb-4">
                <label htmlFor="password" className="block text-gray-700">Password</label>
                <Field name="password" type="password" className="w-full mt-1 border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" />
                {errors.password && touched.password ? <div className="text-red-600">{errors.password}</div> : null}
              </div>
              <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600">Login</button>
            </Form>
          )}
        </Formik>
      </main>
      <Footer />
    </div>
  );
};

export default LoginPage;