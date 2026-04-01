import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks/useAppDispatch';
import { Quote } from '../types';
import api from '../api/axios';
import QuoteCard from '../components/quotes/QuoteCard';
import Pagination from '../components/ui/Pagination';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Plus, TrendingUp, Users, BookOpen, Quote as QuoteIcon } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchQuotes = async (page: number = 1) => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/quotes?page=${page}&limit=9`);
      setQuotes(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
      setTotal(response.data.pagination.total);
      setCurrentPage(page);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch quotes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handlePageChange = (page: number) => {
    fetchQuotes(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
              Welcome to Quotes Platform
            </h1>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Discover and share inspiring quotes from around the world
            </p>
            {user && (
              <div className="flex justify-center gap-4">
                <Link to="/add-quote">
                  <Button className="bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg">
                    <Plus className="w-5 h-5 mr-2" />
                    Share a Quote
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Quotes</p>
                <p className="text-2xl font-bold text-slate-900">{total}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Community</p>
                <p className="text-2xl font-bold text-slate-900">Active</p>
              </div>
            </div>
          </Card>
          <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-pink-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Trending</p>
                <p className="text-2xl font-bold text-slate-900">Quotes</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Quotes Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Latest Quotes</h2>
            <p className="text-slate-600 mt-1">Discover inspiring words from our community</p>
          </div>
          {!user && (
            <Link to="/register">
              <Button variant="ghost">
                Join Community
              </Button>
            </Link>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : error ? (
          <Card className="text-center py-12">
            <p className="text-red-500 mb-4">{error}</p>
            <Button onClick={() => fetchQuotes()} variant="ghost">
              Try Again
            </Button>
          </Card>
        ) : quotes.length === 0 ? (
          <Card className="text-center py-16">
            <QuoteIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">No quotes yet</h3>
            <p className="text-slate-500 mb-6">Be the first to share an inspiring quote!</p>
            {user && (
              <Link to="/add-quote">
                <Button>
                  <Plus className="w-5 h-5 mr-2" />
                  Add First Quote
                </Button>
              </Link>
            )}
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quotes.map((quote) => (
                <QuoteCard key={quote.id} quote={quote} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  hasNext={currentPage < totalPages}
                  hasPrev={currentPage > 1}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
