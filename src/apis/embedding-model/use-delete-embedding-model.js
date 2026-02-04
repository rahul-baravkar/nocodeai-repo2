import { useProject } from '@/hooks'
import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useDeleteEmbeddingModel = ({ onSuccess = () => {} }) => {
  const { project } = useProject()

  const { isPending, mutate } = useMutation({
    mutationFn: ({ id }) =>
      apis.delete({ embeddingModelId: id, projectId: project.id }),
    onSuccess: ({ data }) => {
      successToast({ message: 'Embedding model deleted successfully' })
      onSuccess(data)
    },
    retry: false,
  })

  return { isLoading: isPending, deleteEmbeddingModel: mutate }
}

export default useDeleteEmbeddingModel
