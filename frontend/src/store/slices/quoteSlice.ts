import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { QuoteState, Quote, PaginationInfo, CreateQuoteData, UpdateQuoteData, ApiResponse } from '../../types';

const initialState: QuoteState = {
  quotes: [],
  myQuotes: [],
  pagination: null,
  myPagination: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchQuotes = createAsyncThunk<
  { quotes: Quote[]; pagination: PaginationInfo },
  { page?: number; limit?: number },
  { rejectValue: string }
>('quotes/fetchQuotes', async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
  try {
    const response = await api.get<ApiResponse<Quote[]>>(
      `/quotes?page=${page}&limit=${limit}`
    );
    return {
      quotes: response.data.data!,
      pagination: response.data.pagination!,
    };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch quotes');
  }
});

export const fetchMyQuotes = createAsyncThunk<
  { quotes: Quote[]; pagination: PaginationInfo },
  { page?: number; limit?: number },
  { rejectValue: string }
>('quotes/fetchMyQuotes', async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
  try {
    const response = await api.get<ApiResponse<Quote[]>>(
      `/quotes/user/me?page=${page}&limit=${limit}`
    );
    return {
      quotes: response.data.data!,
      pagination: response.data.pagination!,
    };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to fetch your quotes');
  }
});

export const createQuote = createAsyncThunk<Quote, CreateQuoteData, { rejectValue: string }>(
  'quotes/createQuote',
  async (data, { rejectWithValue }) => {
    try {
      const response = await api.post<ApiResponse<{ quote: Quote }>>('/quotes', data);
      return response.data.data!.quote;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create quote');
    }
  }
);

export const updateQuote = createAsyncThunk<
  Quote,
  { id: string; data: UpdateQuoteData },
  { rejectValue: string }
>('quotes/updateQuote', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put<ApiResponse<{ quote: Quote }>>(`/quotes/${id}`, data);
    return response.data.data!.quote;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Failed to update quote');
  }
});

export const deleteQuote = createAsyncThunk<string, string, { rejectValue: string }>(
  'quotes/deleteQuote',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/quotes/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete quote');
    }
  }
);

const quoteSlice = createSlice({
  name: 'quotes',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearQuotes: (state) => {
      state.quotes = [];
      state.pagination = null;
    },
    clearMyQuotes: (state) => {
      state.myQuotes = [];
      state.myPagination = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Quotes
    builder
      .addCase(fetchQuotes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchQuotes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.quotes = action.payload.quotes;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchQuotes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch quotes';
      });

    // Fetch My Quotes
    builder
      .addCase(fetchMyQuotes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchMyQuotes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myQuotes = action.payload.quotes;
        state.myPagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchMyQuotes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch your quotes';
      });

    // Create Quote
    builder
      .addCase(createQuote.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createQuote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myQuotes.unshift(action.payload);
        if (state.myPagination) {
          state.myPagination.total += 1;
        }
        state.error = null;
      })
      .addCase(createQuote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to create quote';
      });

    // Update Quote
    builder
      .addCase(updateQuote.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateQuote.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.myQuotes.findIndex((q) => q.id === action.payload.id);
        if (index !== -1) {
          state.myQuotes[index] = action.payload;
        }
        const allIndex = state.quotes.findIndex((q) => q.id === action.payload.id);
        if (allIndex !== -1) {
          state.quotes[allIndex] = { ...state.quotes[allIndex], ...action.payload };
        }
        state.error = null;
      })
      .addCase(updateQuote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to update quote';
      });

    // Delete Quote
    builder
      .addCase(deleteQuote.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteQuote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myQuotes = state.myQuotes.filter((q) => q.id !== action.payload);
        state.quotes = state.quotes.filter((q) => q.id !== action.payload);
        if (state.myPagination) {
          state.myPagination.total -= 1;
        }
        state.error = null;
      })
      .addCase(deleteQuote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to delete quote';
      });
  },
});

export const { clearError, clearQuotes, clearMyQuotes } = quoteSlice.actions;
export default quoteSlice.reducer;
