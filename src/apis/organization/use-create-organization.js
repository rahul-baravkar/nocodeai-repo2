import { successToast } from '@/lib'
import { useMutation } from '@tanstack/react-query'

import apis from './apis'

const useCreateOrganization = ({ onSuccess = () => {} }) => {
  const { isPending, mutate } = useMutation({
    mutationFn: ({ data }) => apis.create({ data }),
    onSuccess: ({ data }) => {
      const message = 'Organization created successfully'
      successToast({ message })
      onSuccess(data)
    },
    retry: false,
  })
  return { isLoading: isPending, createOrganization: mutate }
}

export default useCreateOrganization
