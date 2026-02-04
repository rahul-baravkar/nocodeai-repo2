import { useProject } from '@/hooks'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

import apis from './apis'

const useGetEmbeddingModelList = ({ params }) => {
  const { project } = useProject()

  const {
    isLoading,
    data: response,
    refetch,
  } = useQuery({
    queryKey: [QUERY_KEYS.EMBEDDING_MODEL.LIST, params, project.id],
    queryFn: () =>
      apis.list({ params, projectId: project.id }),
    retry: false,
  })

  return {
    isLoading,
    refetchEmbeddingModelList: refetch,
    embeddingModelList: response?.data?.configs || [],
    pagination: {
      limit: response?.data?.limit || 0,
      offset: response?.data?.offset || 0,
      total: response?.data?.total ?? 0,
    },
  }
}

export default useGetEmbeddingModelList
