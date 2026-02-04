import { useProject } from '@/hooks'
import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useUpdateAIModel = ({ onSuccess = () => {} }) => {
  const { project } = useProject()
  const { isPending, mutate } = useMutation({
    mutationFn: ({ data, id }) =>
      apis.update({ data, aiModelId: id, projectId: project.id }),
    onSuccess: ({ data }) => {
      const message = 'AI model updated successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })
  return { isLoading: isPending, updateAIModel: mutate }
}

export default useUpdateAIModel
