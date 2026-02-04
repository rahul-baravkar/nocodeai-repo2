import { Plus } from 'lucide-react'

import { CustomDialog, CustomSheet } from '@/components'

import AIModelForm from './ai-model-form'

const CreateAIModelButton = () => {
  return (
    <CustomSheet
      name="Add New Model"
      title="Add New Model"
      icon={<Plus />}
      description="Configure the AI model credentials and parameters"
    >
      <AIModelForm />
    </CustomSheet>
  )
}

export default CreateAIModelButton
