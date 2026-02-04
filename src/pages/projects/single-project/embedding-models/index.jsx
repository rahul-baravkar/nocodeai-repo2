import { useGetEmbeddingModelList } from '@/apis'
import EmbeddingModelTable from './components/embedding-model-table'

const ProjectEmbeddingModels = () => {
  const { embeddingModelList, isLoading } =
    useGetEmbeddingModelList({ params: {} })

  return (
    <div>
      <EmbeddingModelTable data={embeddingModelList} />
    </div>
  )
}

export default ProjectEmbeddingModels
