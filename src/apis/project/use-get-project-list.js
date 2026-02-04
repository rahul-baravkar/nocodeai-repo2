import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

import apis from './apis'

const useGetProjectList = ({ params }) => {
  const {
    isLoading,
    data: response,
    refetch,
  } = useQuery({
    queryKey: [QUERY_KEYS.PROJECT.LIST, params],
    queryFn: () => apis.list({ params }),
    retry: false,
  })

  return {
    isLoading,
    refetchProjectList: refetch,
    projectList: response?.data?.projects || [],
  }
}

export default useGetProjectList
