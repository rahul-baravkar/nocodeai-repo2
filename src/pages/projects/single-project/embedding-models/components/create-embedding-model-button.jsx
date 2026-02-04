import { Plus } from 'lucide-react'

import { CustomSheet } from '@/components'

import EmbeddingModelForm from './embedding-model-form'

const CreateEmbeddingModelButton = () => {
  return (
    <CustomSheet
      name="Add New Embedding Model"
      title="Add New Embedding Model"
      icon={<Plus />}
      description="Configure the embedding model credentials and parameters"
    >
      <EmbeddingModelForm />
    </CustomSheet>
  )
}

export default CreateEmbeddingModelButton
