import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { UserProfile } from '../components/UserProfile';
import { ActiveProjects } from '../components/ActiveProjects';
import { SkillProgression } from '../components/SkillProgression';

const DashboardPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock API call
        setLoading(false);
      } catch (e) {
        setError('Failed to load dashboard data.');
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Dashboard - Enterprise Application</title>
      </Head>
      <Header />
      <main className="container mx-auto py-8 px-4">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          <>
            <UserProfile />
            <ActiveProjects />
            <SkillProgression />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;