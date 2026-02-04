import { useNavigate } from 'react-router'

import { cn } from '@/lib/utils'
import { appEnv } from '@/constants'
import { SidebarHeader, useSidebar } from '@/components/ui/sidebar'

const SidebarNavHeader = () => {
  const { isMobile, open } = useSidebar()
  const navigate = useNavigate()

  return (
    <SidebarHeader
      onClick={() => navigate('/')}
      className="cursor-pointer h-16 flex items-center justify-center border-b"
    >
      <div
        className={cn('flex items-center', (isMobile || open) && 'space-x-4')}
      >
        <div className="flex aspect-square size-10 items-center justify-center rounded-lg">
          <img src={appEnv.APP_FAVICON_LOGO} />
        </div>
        <div className="grid flex-1 text-left text-lg leading-tight">
          <span className="truncate font-semibold text-primary">
            {appEnv.APP_NAME}
          </span>
        </div>
      </div>
    </SidebarHeader>
  )
}

export default SidebarNavHeader
