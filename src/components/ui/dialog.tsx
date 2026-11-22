import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({ title, description, children, closeLabel, className }: {
  title: string; description?: string; children: ReactNode; closeLabel: string; className?: string;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/40" />
      <DialogPrimitive.Content
        className={cn(
          'fixed z-50 bg-white shadow-raised focus:outline-none',
          'inset-x-0 bottom-0 max-h-[90vh] overflow-y-auto rounded-t-lg p-6 pb-safe',
          'sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[min(32rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-lg',
          className,
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <DialogPrimitive.Title className="text-[1.375rem] font-bold text-navy">{title}</DialogPrimitive.Title>
            {description ? <DialogPrimitive.Description className="mt-1 text-base text-muted">{description}</DialogPrimitive.Description> : <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>}
          </div>
          <DialogPrimitive.Close className="-m-2 inline-flex size-12 items-center justify-center rounded-md text-navy hover:bg-navy-50" aria-label={closeLabel}>
            <X className="size-6" aria-hidden />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
