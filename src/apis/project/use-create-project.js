import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useCreateProject = ({ onSuccess = () => {} }) => {
  const { isPending, mutate } = useMutation({
    mutationFn: ({ data }) => apis.create({ data }),
    onSuccess: ({ data }) => {
      const message = 'Project created successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })
  return { isLoading: isPending, createProject: mutate }
}

export default useCreateProject
