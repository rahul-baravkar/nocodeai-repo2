import { Navigate } from 'react-router'

import { useAuth } from '@/hooks'

import { AuthButton, ThemeToggle } from '@/components'
import { SidebarTrigger } from '@/components/ui/sidebar'

const ProjectHeader = () => {
  const { isAuth } = useAuth()
  if (!isAuth) return <Navigate to="/auth/sign-in" />
  return (
    <header className="flex h-16 shrink-0 px-4 items-center justify-between gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-16 border-b w-full print:hidden">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1 size-8" />
      </div>
      <div className="flex items-center gap-1 justify-center">
        <AuthButton />
        <ThemeToggle />
      </div>
    </header>
  )
}

export default ProjectHeader
