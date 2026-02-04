import { useGetAIModelList } from '@/apis'
import AIModelTable from './components/ai-models-table'

const ProjectAIModels = () => {
  const { aiModelList } = useGetAIModelList({ params: {} })

  return (
    <div>
      <AIModelTable data={aiModelList} />
    </div>
  )
}

export default ProjectAIModels
