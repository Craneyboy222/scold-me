import React from 'react';
import Head from 'next/head';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { UserProfileEditor } from '../components/UserProfileEditor';

const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Profile - Enterprise Application</title>
      </Head>
      <Header />
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-2xl font-bold text-center mb-8">Manage Your Profile</h1>
        <UserProfileEditor />
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;