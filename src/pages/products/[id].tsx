import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ProductDetail } from '../../components/ProductDetail';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        // Mock API call
        setLoading(false);
      } catch (e) {
        setError('Failed to load product details.');
        setLoading(false);
      }
    };
    if (id) {
      fetchProductDetail();
    }
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Product Details - Enterprise Application</title>
      </Head>
      <Header />
      <main className="container mx-auto py-8 px-4">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : (
          <ProductDetail productId={id as string} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;