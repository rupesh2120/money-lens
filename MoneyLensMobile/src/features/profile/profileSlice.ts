import {clearUserData} from '../../store/clearUserData';
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getProfile, type UserProfile} from './api/getProfile';

type ProfileState = {
  profile: UserProfile | null;
  status: 'idle' | 'loading' | 'success' | 'guest' | 'error';
  currentRequestId: string | undefined;
};

const initialState: ProfileState = {
  profile: null,
  status: 'idle',
  currentRequestId: undefined,
};

export const fetchProfile = createAsyncThunk<
  UserProfile | null,
  void,
  {rejectValue: string}
>('profile/fetch', async (_unused, {signal, rejectWithValue}) => {
  try {
    return await getProfile(signal);
  } catch {
    return rejectWithValue('Unable to load profile');
  }
});

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearProfile: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(clearUserData, () => initialState)
      .addCase(fetchProfile.pending, (state, action) => {
        state.profile = null;
        state.status = 'loading';
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.currentRequestId = undefined;
        state.profile = action.payload;
        state.status = action.payload ? 'success' : 'guest';
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;

        state.profile = null;
        state.currentRequestId = undefined;
        state.status = action.meta.aborted ? 'idle' : 'error';
      });
  },
});

export const {clearProfile} = profileSlice.actions;
export default profileSlice.reducer;
