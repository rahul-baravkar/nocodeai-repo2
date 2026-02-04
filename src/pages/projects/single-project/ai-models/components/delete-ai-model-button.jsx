import { useDeleteAIModel } from '@/apis'
import { ConfirmDeleteButton } from '@/components'

const DeleteAIModelButton = ({ aiModelId }) => {
  const { isLoading, deleteAIModel } = useDeleteAIModel({ onSuccess: () => {} })
  return (
    <ConfirmDeleteButton
      itemName="AI model"
      isLoading={isLoading}
      onDelete={() => deleteAIModel({ id: aiModelId })}
    />
  )
}

export default DeleteAIModelButton
