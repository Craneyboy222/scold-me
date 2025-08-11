import { useEffect, useState } from 'react';
import axios from 'axios';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorComponent from '../../components/ErrorComponent';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { AdminLayout } from '../../components/AdminLayout';

const AdminAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error} />;

  return (
    <AdminLayout>
      <AnalyticsDashboard data={analyticsData} />
    </AdminLayout>
  );
};

export default AdminAnalytics;