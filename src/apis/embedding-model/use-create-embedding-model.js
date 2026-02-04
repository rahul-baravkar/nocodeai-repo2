import { useProject } from '@/hooks'
import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useCreateEmbeddingModel = ({ onSuccess = () => {} }) => {
  const { project } = useProject()

  const { isPending, mutate } = useMutation({
    mutationFn: ({ data }) =>
      apis.create({ data, projectId: project.id }),
    onSuccess: ({ data }) => {
      successToast({ message: 'Embedding model created successfully' })
      onSuccess(data)
    },
    retry: false,
  })

  return { isLoading: isPending, createEmbeddingModel: mutate }
}

export default useCreateEmbeddingModel
