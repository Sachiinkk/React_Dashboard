import { createSlice } from '@reduxjs/toolkit';

// Load auth from localStorage if exists
const savedAuth = localStorage.getItem('authState');
const initialState = savedAuth
  ? JSON.parse(savedAuth)
  : { isAuthenticated: false, user: null, role: null, token: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.token = action.payload.token;

      localStorage.setItem('authState', JSON.stringify(state)); // save
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;
      state.token = null;

      localStorage.removeItem('authState'); // remove
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
