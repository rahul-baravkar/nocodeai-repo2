import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isAuth: false,
  user: null,
  accessToken: null,
  refreshToken: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action) => {
      const { user, accessToken, refreshToken } = action.payload
      state.user = user
      state.accessToken = accessToken
      state.refreshToken = refreshToken
      state.isAuth = Boolean(accessToken)
    },

    logout: (state) => {
      state.isAuth = false
      state.user = null
      state.accessToken = null
      state.refreshToken = null
    },

    setUser: (state, action) => {
      const { user } = action.payload
      state.user = user
    },
  },
})

export const { setAuth, logout, setUser } = authSlice.actions
export default authSlice.reducer
