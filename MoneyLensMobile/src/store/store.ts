import {configureStore} from '@reduxjs/toolkit';
import wealthReducer from '../features/wealth/wealthSlice';
import profileReducer from '../features/profile/profileSlice';

export const store = configureStore({
  reducer: {
    wealth: wealthReducer,
    profile: profileReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;