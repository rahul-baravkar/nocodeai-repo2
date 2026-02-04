import axios from 'axios'
import store from '@/store'
import { errorToast } from '@/lib'
import { logout } from '@/store/slices/auth-slice'
import { ERROR_MESSAGE, SERVICE_BASE_URLS } from '@/constants'

const applyInterceptors = (instance) => {
  instance.interceptors.request.use((config) => {
    const token = store.getState().auth.accessToken
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (!error.response) {
        errorToast({ message: ERROR_MESSAGE.NETWORK_ERROR })
      } else if (error.response.status === 401) {
        store.dispatch(logout())
        window.location.href = '/'
        errorToast({ message: ERROR_MESSAGE.JWT_EXPIRED })
      } else {
        errorToast({
          message:
            error.response.data?.message || ERROR_MESSAGE.INTERNAL_SERVER_ERROR,
        })
      }
      return Promise.reject(error)
    }
  )
}

export const createAxiosInstance = (baseURL) => {
  const instance = axios.create({ baseURL })
  applyInterceptors(instance)
  return instance
}

export const accountApi = createAxiosInstance(SERVICE_BASE_URLS.accountURL)
export const projectApi = createAxiosInstance(SERVICE_BASE_URLS.projectURL)

export const apiRequest = ({
  api,
  url,
  data = {},
  params = {},
  isFormData,
  method,
  ...rest
}) => {
  return api({
    url,
    method,
    headers: {
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
    },
    params,
    data,
    ...rest,
  })
}
