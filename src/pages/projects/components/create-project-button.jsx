import { useState } from 'react'
import { Plus } from 'lucide-react'
import { CustomDialog } from '@/components'
import CreateProjectForm from './create-project-form'

const CreateProjectButton = ({ isSidebarOpen, refetchProjectList }) => {
  const [open, setOpen] = useState(false)
  return (
    <CustomDialog
      open={open}
      setOpen={setOpen}
      title="Create Project"
      description="Enter the required details to set up a new project and start managing your work efficiently."
      name={isSidebarOpen ? 'Create project' : null}
      btnClassName="w-full"
      variant="default"
      icon={<Plus />}
    >
      <CreateProjectForm refetchProjectList={refetchProjectList} />
    </CustomDialog>
  )
}

export default CreateProjectButton
