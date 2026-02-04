import { useDeleteEmbeddingModel } from '@/apis'
import { ConfirmDeleteButton } from '@/components'

const DeleteEmbeddingModelButton = ({ embeddingModelId }) => {
  const { isLoading, deleteEmbeddingModel } = useDeleteEmbeddingModel({
    onSuccess: () => {},
  })

  return (
    <ConfirmDeleteButton
      itemName="Embedding model"
      isLoading={isLoading}
      onDelete={() => deleteEmbeddingModel({ id: embeddingModelId })}
    />
  )
}

export default DeleteEmbeddingModelButton
