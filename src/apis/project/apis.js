import { apiRequest, projectApi } from '@/request'
import { REQUEST_METHOD } from '@/constants'

const urls = {
  projectEndPoint: `/projects`,
  projectIdEndPoint: (id) => `/projects/${id}`,
}

const apis = {
  create: ({ data }) =>
    apiRequest({
      api: projectApi,
      data,
      url: urls.projectEndPoint,
      method: REQUEST_METHOD.POST,
    }),
  list: ({ params }) =>
    apiRequest({
      api: projectApi,
      params,
      url: urls.projectEndPoint,
      method: REQUEST_METHOD.GET,
    }),
  get: ({ id }) =>
    apiRequest({
      api: projectApi,
      url: urls.projectIdEndPoint(id),
      method: REQUEST_METHOD.GET,
    }),
  update: ({ id, data }) =>
    apiRequest({
      api: projectApi,
      data,
      url: urls.projectIdEndPoint(id),
      method: REQUEST_METHOD.PUT,
    }),
  delete: ({ id }) =>
    apiRequest({
      api: projectApi,
      url: urls.projectIdEndPoint(id),
      method: REQUEST_METHOD.DELETE,
    }),
}

export default apis
