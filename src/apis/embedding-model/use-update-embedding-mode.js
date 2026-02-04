import { useProject } from '@/hooks'
import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useUpdateEmbeddingModel = ({ onSuccess = () => {} }) => {
  const { project } = useProject()

  const { isPending, mutate } = useMutation({
    mutationFn: ({ data, id }) =>
      apis.update({
        data,
        embeddingModelId: id,
        projectId: project.id,
      }),
    onSuccess: ({ data }) => {
      successToast({ message: 'Embedding model updated successfully' })
      onSuccess(data)
    },
    retry: false,
  })

  return { isLoading: isPending, updateEmbeddingModel: mutate }
}

export default useUpdateEmbeddingModel
