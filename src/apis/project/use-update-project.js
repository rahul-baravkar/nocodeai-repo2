import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useUpdateProject = ({ onSuccess = () => {} }) => {
  const { isPending, mutate } = useMutation({
    mutationFn: ({ data, id }) => apis.update({ data, id }),
    onSuccess: ({ data }) => {
      const message = 'Project updated successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })
  return { isLoading: isPending, updateProject: mutate }
}

export default useUpdateProject
