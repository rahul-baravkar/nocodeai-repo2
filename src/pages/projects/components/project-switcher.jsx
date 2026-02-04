import * as React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router'
import { ChevronsUpDown, Dot } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { Spinner } from '@/components/ui/spinner'

import { useProject } from '@/hooks'
import { setProject } from '@/store'
import { useGetProjectList } from '@/apis'

import CreateProjectButton from './create-project-button'

const ProjectSwitcher = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { project } = useProject()
  const { isMobile, open } = useSidebar()
  const { isLoading, projectList, refetchProjectList } = useGetProjectList({
    params: {},
  })

  const [activeProject, setActiveProject] = React.useState(null)

  React.useEffect(() => {
    const activeProject = projectList?.find((p) => p.id === project?.id)
    if (!activeProject) {
      if (projectList.length) {
        setActiveProject(projectList[0])
        dispatch(setProject(projectList[0]))
      } else setActiveProject(null)
    } else setActiveProject(activeProject)
  }, [projectList])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-3">
        <Spinner />
      </div>
    )
  }

  if (!projectList.length) {
    dispatch(setProject(null))
    return (
      <div className="p-2">
        <CreateProjectButton
          refetchProjectList={refetchProjectList}
          isSidebarOpen={open}
        />
      </div>
    )
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem className="p-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground hover:bg-secondary border focus:outline-none focus-visible:ring-0 cursor-pointer"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                {activeProject?.name?.[0].toUpperCase()}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {activeProject?.name}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            align="start"
            side={isMobile ? 'bottom' : 'right'}
            sideOffset={4}
          >
            <DropdownMenuLabel>Projects</DropdownMenuLabel>

            <DropdownMenuItem className="gap-1 p-2 flex flex-col mb-2 items-start cursor-pointer bg-muted">
              <div className="flex">
                <div className="flex items-center justify-center">
                  <Dot className="animate-pulse text-green-500 size-5" />
                </div>
                <span className="truncate">{activeProject?.name}</span>
              </div>
            </DropdownMenuItem>

            {projectList
              .filter((p) => p.id !== activeProject?.id)
              .map((project) => (
                <DropdownMenuItem
                  key={project.name}
                  onClick={() => {
                    setActiveProject(project)
                    dispatch(setProject(project))
                    navigate(`/projects/${project.id}/ai-models`)
                  }}
                  className="gap-2 p-2 cursor-pointer "
                >
                  <span className="truncate">{project.name}</span>
                </DropdownMenuItem>
              ))}
            <DropdownMenuSeparator />
            <CreateProjectButton
              refetchProjectList={refetchProjectList}
              isSidebarOpen={true}
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

export default ProjectSwitcher
