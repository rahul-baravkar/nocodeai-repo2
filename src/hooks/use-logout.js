import { useDispatch } from 'react-redux'

import { logout } from '@/store'

const useLogout = () => {
  const dispatch = useDispatch()
  const logoutUser = () => dispatch(logout())
  return { logout: logoutUser }
}

export default useLogout
