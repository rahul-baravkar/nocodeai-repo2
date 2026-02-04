import { useProject } from '@/hooks'
import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useDeleteAIModel = ({ onSuccess = () => {} }) => {
  const { project } = useProject()
  const { isPending, mutate } = useMutation({
    mutationFn: ({ id }) =>
      apis.delete({ aiModelId: id, projectId: project.id }),
    onSuccess: ({ data }) => {
      const message = 'AI model deleted successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })

  return { isLoading: isPending, deleteAIModel: mutate }
}

export default useDeleteAIModel
