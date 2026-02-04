import { useSelector } from 'react-redux'

const useProject = () => {
  const { project } = useSelector((state) => state.project)
  return { project }
}

export default useProject
