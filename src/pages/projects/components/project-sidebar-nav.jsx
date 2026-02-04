import { NavLink } from 'react-router'
import { Wrench, SlidersHorizontal, Settings, Bot } from 'lucide-react'

import {
  SidebarContent,
  SidebarGroup,
  SidebarMenu,
  useSidebar,
} from '@/components/ui/sidebar'
import useProject from '@/hooks/use-project'

import { cn } from '@/lib/utils'

const navMain = [
  {
    title: 'AI Models',
    path: '/projects',
    icon: Wrench,
    endPoint: 'ai-models',
  },
  {
    title: 'Data Sources',
    path: '/projects',
    icon: SlidersHorizontal,
    endPoint: 'data-sources',
  },
  {
    title: 'Details',
    path: '/projects',
    icon: Settings,
    endPoint: 'details',
  },
   {
    title: 'Embedding Models',
    path: '/projects',
    icon: Bot,
    endPoint: 'embedding-model',
  },
]

const ProjectSidebarNav = () => {
  const { open, isMobile, setOpenMobile } = useSidebar()
  const { project } = useProject()

  if (!project) {
    if (!open)
      return (
        <div className="h-full flex items-center justify-center flex-col gap-2"></div>
      )
    return (
      <div className="h-full flex items-center justify-center">
        Project not found!
      </div>
    )
  }

  return (
    <SidebarContent>
      <SidebarGroup className="space-y-1">
        {[...navMain, ,].map((item) => (
          <SidebarMenu key={item.endPoint}>
            <NavLink
              onClick={() => setOpenMobile(false)}
              to={`${item.path}/${project?.id}/${item.endPoint}`}
              className={({ isActive }) =>
                cn(
                  'flex items-center space-x-2 hover:bg-muted p-2 rounded-lg text-foreground',
                  isActive && 'bg-active/10 text-active'
                )
              }
            >
              <item.icon size={15} />
              <span className={cn('text-sm', !open && !isMobile && 'hidden')}>
                {item.title}
              </span>
            </NavLink>
          </SidebarMenu>
        ))}
      </SidebarGroup>
    </SidebarContent>
  )
}

export default ProjectSidebarNav
