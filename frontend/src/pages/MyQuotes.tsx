import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { fetchMyQuotes, deleteQuote } from '../store/slices/quoteSlice';
import { Quote, PlusCircle } from 'lucide-react';
import QuoteCard from '../components/quotes/QuoteCard';
import Pagination from '../components/ui/Pagination';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const MyQuotes: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { myQuotes, myPagination, isLoading, error } = useAppSelector((state) => state.quotes) as { myQuotes: any[]; myPagination: any; isLoading: boolean; error: string | null };
  const [currentPage, setCurrentPage] = useState(1);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchMyQuotes({ page: currentPage, limit: 10 }));
  }, [dispatch, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (quote: any) => {
    navigate(`/edit-quote/${quote.id}`, { state: { quote } });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this quote?')) {
      return;
    }

    setDeletingId(id);
    try {
      await dispatch(deleteQuote(id)).unwrap();
      toast.success('Quote deleted successfully');
    } catch (error) {
      toast.error('Failed to delete quote');
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading && myQuotes.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          <p className="text-secondary-600 font-medium">Loading your quotes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="text-center max-w-md">
          <div className="text-red-500 mb-4">
            <Quote className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-secondary-900 mb-2">
            Failed to load your quotes
          </h3>
          <p className="text-secondary-600 mb-4">{error}</p>
          <button
            onClick={() => dispatch(fetchMyQuotes({ page: currentPage, limit: 10 }))}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Try again
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-2">
            My Quotes
          </h1>
          <p className="text-secondary-600">
            Manage your inspiring quotes
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => navigate('/add-quote')}
          leftIcon={<PlusCircle className="w-5 h-5" />}
        >
          Add New Quote
        </Button>
      </div>

      {/* Quotes Grid */}
      {myQuotes.length === 0 ? (
        <Card className="text-center py-16">
          <Quote className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            No quotes yet
          </h3>
          <p className="text-secondary-600 mb-6">
            Start sharing your wisdom with the world!
          </p>
          <Button
            variant="primary"
            onClick={() => navigate('/add-quote')}
            leftIcon={<PlusCircle className="w-5 h-5" />}
          >
            Create Your First Quote
          </Button>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {myQuotes.map((quote: typeof myQuotes[number], index: number) => (
              <div
                key={quote.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <QuoteCard
                  quote={quote}
                  showActions
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isDeleting={deletingId === quote.id}
                />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {myPagination && myPagination.totalPages > 1 && (
            <Pagination
              currentPage={myPagination.page}
              totalPages={myPagination.totalPages}
              onPageChange={handlePageChange}
              hasNext={myPagination.hasNext}
              hasPrev={myPagination.hasPrev}
            />
          )}
        </>
      )}
    </div>
  );
};

export default MyQuotes;
