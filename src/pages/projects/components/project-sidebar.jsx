import { Sidebar, SidebarRail } from '@/components/ui/sidebar'

import SidebarNavHeader from './sidebar-nav-header'
import ProjectSwitcher from './project-switcher'
import ProjectSidebarNav from './project-sidebar-nav'
import ProjectSidebarFooter from './project-sidebar-footer'

const ProjectSidebar = () => {
  return (
    <Sidebar collapsible="icon" className="print:hidden">
      <SidebarNavHeader />
      <ProjectSwitcher />
      <ProjectSidebarNav />
      <ProjectSidebarFooter />
      <SidebarRail />
    </Sidebar>
  )
}

export default ProjectSidebar
