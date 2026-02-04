import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

import apis from './apis'

const useGetProject = ({ id }) => {
  const { isLoading, data: response } = useQuery({
    queryKey: [QUERY_KEYS.PROJECT.SINGLE, id],
    queryFn: () => apis.get({ id }),
    retry: false,
  })
  return { isLoading, project: response?.data }
}

export default useGetProject
