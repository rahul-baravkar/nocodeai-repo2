import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib'

const CustomSheet = ({
  open,
  setOpen,
  icon,
  name = null,
  title,
  description,
  children,
  variant = 'outline',
  btnClassName = '',
  className = '',
}) => {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant={variant} className={cn(btnClassName)}>
          {icon} {name}
        </Button>
      </SheetTrigger>
      <SheetContent className={cn('w-full sm:min-w-md', className)}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="px-4 sm:px-6 h-full overflow-y-auto pb-10">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default CustomSheet
