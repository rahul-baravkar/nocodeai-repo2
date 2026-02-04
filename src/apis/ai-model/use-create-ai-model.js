import { useProject } from '@/hooks'
import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useCreateAIModel = ({ onSuccess = () => {} }) => {
  const { project } = useProject()
  const { isPending, mutate } = useMutation({
    mutationFn: ({ data }) => apis.create({ data, projectId: project.id }),
    onSuccess: ({ data }) => {
      const message = 'AI model created successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })
  return { isLoading: isPending, createAIModel: mutate }
}

export default useCreateAIModel
