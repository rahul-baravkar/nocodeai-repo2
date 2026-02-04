import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib'

const CustomDialog = ({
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
  showActionBtn = true,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {showActionBtn && (
        <DialogTrigger asChild>
          <Button variant={variant} className={cn(btnClassName)}>
            {icon} {name}
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className={cn('w-full sm:min-w-md', className)}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="h-full overflow-y-auto">{children}</div>
      </DialogContent>
    </Dialog>
  )
}

export default CustomDialog
