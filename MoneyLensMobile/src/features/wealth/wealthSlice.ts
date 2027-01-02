import {clearUserData} from '../../store/clearUserData';
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getAssets} from './api/getAssets';
import type {AssetItem, AssetList} from './types';

type WealthState = {
  items: AssetItem[];
  hasMore: boolean;
  status: 'idle' | 'loading' | 'success' | 'guest' | 'error';
  currentRequestId: string | undefined;
};

const initialState: WealthState = {
  items: [],
  hasMore: false,
  status: 'idle',
  currentRequestId: undefined,
};

export const fetchWealth = createAsyncThunk<
  AssetList | null,
  void,
  {rejectValue: string}
>('wealth/fetch', async (_unused, {signal, rejectWithValue}) => {
  try {
    return await getAssets(signal);
  } catch {
    return rejectWithValue('Unable to load assets');
  }
});

const wealthSlice = createSlice({
  name: 'wealth',
  initialState,
  reducers: {
    clearWealth: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(clearUserData, () => initialState)
      .addCase(fetchWealth.pending, (state, action) => {
        state.items = [];
        state.hasMore = false;
        state.status = 'loading';
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchWealth.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.currentRequestId = undefined;

        if (action.payload === null) {
          state.items = [];
          state.hasMore = false;
          state.status = 'guest';
          return;
        }

        state.items = action.payload.items;
        state.hasMore = action.payload.hasMore;
        state.status = 'success';
      })
      .addCase(fetchWealth.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.items = [];
        state.hasMore = false;
        state.currentRequestId = undefined;
        state.status = action.meta.aborted ? 'idle' : 'error';
      });
  },
});

export const {clearWealth} = wealthSlice.actions;
export default wealthSlice.reducer;
