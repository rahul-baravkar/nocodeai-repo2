import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useDeleteProject = ({ onSuccess = () => {} }) => {
  const { isPending, mutate } = useMutation({
    mutationFn: ({ id }) => apis.delete({ id }),
    onSuccess: ({ data }) => {
      const message = 'Project deleted successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })

  return { isLoading: isPending, deleteProject: mutate }
}

export default useDeleteProject
