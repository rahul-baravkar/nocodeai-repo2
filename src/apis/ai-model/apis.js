import { apiRequest, projectApi } from '@/request'
import { REQUEST_METHOD } from '@/constants'

const urls = {
  aiModelEndPoint: ({ projectId }) => `/projects/${projectId}/ai-models`,
  aiModelIdEndPoint: ({ projectId, aiModelId }) =>
    `/projects/${projectId}/ai-models/${aiModelId}`,
}

const apis = {
  create: ({ data, projectId }) =>
    apiRequest({
      api: projectApi,
      data,
      url: urls.aiModelEndPoint({ projectId }),
      method: REQUEST_METHOD.POST,
    }),
  list: ({ params, projectId }) =>
    apiRequest({
      api: projectApi,
      params,
      url: urls.aiModelEndPoint({ projectId }),
      method: REQUEST_METHOD.GET,
    }),
  get: ({ aiModelId, projectId }) =>
    apiRequest({
      api: projectApi,
      url: urls.aiModelIdEndPoint({ projectId, aiModelId }),
      method: REQUEST_METHOD.GET,
    }),
  update: ({ aiModelId, data, projectId }) =>
    apiRequest({
      api: projectApi,
      data,
      url: urls.aiModelIdEndPoint({ projectId, aiModelId }),
      method: REQUEST_METHOD.PUT,
    }),
  delete: ({ aiModelId, projectId }) =>
    apiRequest({
      api: projectApi,
      url: urls.aiModelIdEndPoint({ projectId, aiModelId }),
      method: REQUEST_METHOD.DELETE,
    }),
}

export default apis
