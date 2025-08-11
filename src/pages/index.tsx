import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Header } from '../components/Header';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { Footer } from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise Application</title>
        <meta name="description" content="Enterprise application for project management and collaboration." />
      </Head>
      <Header />
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-center mb-8">Welcome to the Enterprise Application</h1>
        <FeaturedProjects />
        <div className="mt-8 text-center">
          <Link href="/login">
            <a className="text-blue-500 hover:text-blue-700">Login</a>
          </Link>
          {' '}or{' '}
          <Link href="/register">
            <a className="text-blue-500 hover:text-blue-700">Sign Up</a>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;