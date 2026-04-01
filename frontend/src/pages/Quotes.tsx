import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { fetchQuotes } from '../store/slices/quoteSlice';
import { Quote } from 'lucide-react';
import QuoteCard from '../components/quotes/QuoteCard';
import Pagination from '../components/ui/Pagination';
import Card from '../components/ui/Card';

const Quotes: React.FC = () => {
  const dispatch = useAppDispatch();
  const { quotes, pagination, isLoading, error } = useAppSelector((state) => state.quotes) as { quotes: any[]; pagination: any; isLoading: boolean; error: string | null };
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchQuotes({ page: currentPage, limit: 10 }));
  }, [dispatch, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading && quotes.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          <p className="text-secondary-600 font-medium">Loading quotes...</p>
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
            Failed to load quotes
          </h3>
          <p className="text-secondary-600 mb-4">{error}</p>
          <button
            onClick={() => dispatch(fetchQuotes({ page: currentPage, limit: 10 }))}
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
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-2">
          All Quotes
        </h1>
        <p className="text-secondary-600">
          Discover inspiring quotes from our community
        </p>
      </div>

      {/* Quotes Grid */}
      {quotes.length === 0 ? (
        <Card className="text-center py-16">
          <Quote className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            No quotes yet
          </h3>
          <p className="text-secondary-600">
            Be the first to share an inspiring quote!
          </p>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {quotes.map((quote: typeof quotes[number], index: number) => (
              <div
                key={quote.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <QuoteCard quote={quote} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
              hasNext={pagination.hasNext}
              hasPrev={pagination.hasPrev}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Quotes;
