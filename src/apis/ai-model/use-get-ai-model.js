import { useProject } from '@/hooks'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

import apis from './apis'

const useGetAIModel = ({ id }) => {
  const { project } = useProject()
  const { isLoading, data: response } = useQuery({
    queryKey: [QUERY_KEYS.PROJECT.SINGLE, id],
    queryFn: () => apis.get({ aiModelId: id, projectId: project.id }),
    retry: false,
  })
  return { isLoading, aiModel: response?.data }
}

export default useGetAIModel
