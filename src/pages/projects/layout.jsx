import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

import OutletComponent from './components/outlet-component'
import ProjectHeader from './components/project-header'
import ProjectSidebar from './components/project-sidebar'

const ProjectLayout = () => {
  return (
    <SidebarProvider>
      <ProjectSidebar />
      <main className="w-full">
        <SidebarInset>
          <ProjectHeader />
          <OutletComponent />
        </SidebarInset>
      </main>
    </SidebarProvider>
  )
}

export default ProjectLayout
