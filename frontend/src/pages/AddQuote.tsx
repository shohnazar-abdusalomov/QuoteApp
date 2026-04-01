import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/useAppDispatch';
import { createQuote } from '../store/slices/quoteSlice';
import { Quote, ArrowLeft, Send } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import toast from 'react-hot-toast';

const AddQuote: React.FC = () => {
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<{ content?: string }>({});

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading } = useAppSelector((state) => state.quotes) as { isLoading: boolean };

  const charCount = content.length;
  const maxChars = 1000;
  const minChars = 10;

  const validateForm = () => {
    const newErrors: { content?: string } = {};

    if (!content.trim()) {
      newErrors.content = 'Quote content is required';
    } else if (content.trim().length < minChars) {
      newErrors.content = `Quote must be at least ${minChars} characters`;
    } else if (content.trim().length > maxChars) {
      newErrors.content = `Quote must not exceed ${maxChars} characters`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await dispatch(createQuote({ content: content.trim() })).unwrap();
      toast.success('Quote created successfully!');
      navigate('/my-quotes');
    } catch (error) {
      toast.error('Failed to create quote');
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-secondary-600 hover:text-secondary-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-2">
          Add New Quote
        </h1>
        <p className="text-secondary-600">
          Share your inspiring words with the world
        </p>
      </div>

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quote Input */}
          <div>
            <label
              htmlFor="content"
              className="block text-sm font-medium text-secondary-700 mb-2"
            >
              Your Quote
            </label>
            <div className="relative">
              <div className="absolute top-4 left-4 text-primary-200 pointer-events-none">
                <Quote className="w-8 h-8" />
              </div>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your inspiring quote here..."
                rows={6}
                maxLength={maxChars}
                className={`
                  w-full px-4 py-4 pl-14 bg-white border rounded-xl text-secondary-900 
                  placeholder-secondary-400 resize-none
                  focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200
                  ${errors.content
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-secondary-200 focus:ring-primary-500'
                  }
                `}
              />
            </div>

            {/* Character Count */}
            <div className="flex items-center justify-between mt-2">
              <div>
                {errors.content && (
                  <p className="text-sm text-red-500">{errors.content}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm ${
                    charCount > maxChars
                      ? 'text-red-500'
                      : charCount < minChars
                      ? 'text-secondary-400'
                      : 'text-green-500'
                  }`}
                >
                  {charCount}/{maxChars}
                </span>
                {charCount >= minChars && charCount <= maxChars && (
                  <span className="text-green-500">✓</span>
                )}
              </div>
            </div>

            {/* Helper Text */}
            <p className="mt-2 text-sm text-secondary-500">
              Minimum {minChars} characters, maximum {maxChars} characters
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-secondary-100">
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              leftIcon={<Send className="w-5 h-5" />}
            >
              Publish Quote
            </Button>
          </div>
        </form>
      </Card>

      {/* Tips */}
      <Card className="mt-6 bg-primary-50 border-primary-100">
        <h3 className="font-semibold text-primary-900 mb-3">Tips for a great quote:</h3>
        <ul className="space-y-2 text-sm text-primary-800">
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Keep it concise and impactful</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Share original thoughts or well-known wisdom</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Inspire, motivate, or provoke thought</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500">•</span>
            <span>Be respectful and positive</span>
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default AddQuote;
