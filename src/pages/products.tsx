import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProductList } from '../components/ProductList';

const ProductsPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock API call
        setLoading(false);
      } catch (e) {
        setError('Failed to load products.');
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Products - Enterprise Application</title>
      </Head>
      <Header />
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-2xl font-bold text-center mb-8">Product Marketplace</h1>
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          <ProductList />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;