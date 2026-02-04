import { apiRequest, projectApi } from '@/request'
import { REQUEST_METHOD } from '@/constants'

const urls = {
  embeddingModels: ({ projectId }) =>
    `/projects/${projectId}/embedding-models`,

  embeddingModelById: ({ projectId, embeddingModelId }) =>
    `/projects/${projectId}/embedding-models/${embeddingModelId}`,

  activeEmbeddingModels: ({ projectId }) =>
    `/projects/${projectId}/embedding-models/active`,
}

const apis = {
  create: ({ data, projectId }) =>
    apiRequest({
      api: projectApi,
      data,
      url: urls.embeddingModels({ projectId }),
      method: REQUEST_METHOD.POST,
    }),

  list: ({ params, projectId }) =>
    apiRequest({
      api: projectApi,
      params,
      url: urls.embeddingModels({ projectId }),
      method: REQUEST_METHOD.GET,
    }),

  listActive: ({ projectId }) =>
    apiRequest({
      api: projectApi,
      url: urls.activeEmbeddingModels({ projectId }),
      method: REQUEST_METHOD.GET,
    }),

  get: ({ embeddingModelId, projectId }) =>
    apiRequest({
      api: projectApi,
      url: urls.embeddingModelById({ projectId, embeddingModelId }),
      method: REQUEST_METHOD.GET,
    }),

  update: ({ data, embeddingModelId, projectId }) =>
    apiRequest({
      api: projectApi,
      data,
      url: urls.embeddingModelById({ projectId, embeddingModelId }),
      method: REQUEST_METHOD.PUT,
    }),

  delete: ({ embeddingModelId, projectId }) =>
    apiRequest({
      api: projectApi,
      url: urls.embeddingModelById({ projectId, embeddingModelId }),
      method: REQUEST_METHOD.DELETE,
    }),
}

export default apis
