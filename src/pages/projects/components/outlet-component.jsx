import { Outlet } from 'react-router'

import { cn } from '@/lib'
import { useSidebar } from '@/components/ui/sidebar'

const OutletComponent = () => {
  const { open, isMobile } = useSidebar()
  return (
    <div
      className={cn(
        'p-4 transition-all',
        open ? 'w-[calc(100vw-260px)]' : 'w-[calc(100vw-50px)]',
        isMobile && 'w-full'
      )}
    >
      <Outlet />
    </div>
  )
}

export default OutletComponent
