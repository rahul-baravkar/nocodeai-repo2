import { useProject } from '@/hooks'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

import apis from './apis'

const useGetEmbeddingModel = ({ id }) => {
  const { project } = useProject()

  const { isLoading, data: response } = useQuery({
    queryKey: [QUERY_KEYS.EMBEDDING_MODEL.SINGLE, id],
    queryFn: () =>
      apis.get({ embeddingModelId: id, projectId: project.id }),
    retry: false,
  })

  return { isLoading, embeddingModel: response?.data }
}

export default useGetEmbeddingModel
