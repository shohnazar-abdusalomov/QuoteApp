import React from 'react';
import { Quote } from '../../types';
import { User, Calendar, Edit2, Trash2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface QuoteCardProps {
  quote: Quote;
  showActions?: boolean;
  onEdit?: (quote: Quote) => void;
  onDelete?: (id: string) => void;
  isDeleting?: boolean;
}

const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  showActions = false,
  onEdit,
  onDelete,
  isDeleting = false,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card hover className="group">
      <div className="flex flex-col h-full">
        {/* Quote Content */}
        <div className="flex-1 mb-4">
          <div className="relative">
            <div className="absolute -top-2 -left-2 text-6xl text-primary-100 font-serif select-none">
              "
            </div>
            <p className="text-secondary-800 text-lg leading-relaxed pl-6 pr-2 relative z-10">
              {quote.content}
            </p>
          </div>
        </div>

        {/* Quote Meta */}
        <div className="flex items-center justify-between pt-4 border-t border-secondary-100">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-secondary-600">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium text-sm">{quote.username}</span>
            </div>
            <div className="flex items-center gap-1 text-secondary-400 text-sm">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(quote.created_at)}</span>
            </div>
          </div>

          {/* Actions */}
          {showActions && (
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {onEdit && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(quote)}
                  leftIcon={<Edit2 className="w-4 h-4" />}
                >
                  Edit
                </Button>
              )}
              {onDelete && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(quote.id)}
                  disabled={isDeleting}
                  leftIcon={<Trash2 className="w-4 h-4 text-red-500" />}
                  className="text-red-600 hover:bg-red-50"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default QuoteCard;
