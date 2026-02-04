import { accountApi, apiRequest } from '@/request'
import { REQUEST_METHOD } from '@/constants'

const urls = {
  organizationEndPoint: `/organizations`,
  organizationIdEndPoint: (id) => `/organizations/${id}`,
}

const apis = {
  create: ({ data }) =>
    apiRequest({
      api: accountApi,
      data,
      url: urls.organizationEndPoint,
      method: REQUEST_METHOD.POST,
    }),
}

export default apis
