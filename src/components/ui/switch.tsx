import * as SwitchPrimitive from '@radix-ui/react-switch';
import { cn } from '@/lib/utils';

export function Switch({ className, ...props }: SwitchPrimitive.SwitchProps) {
  return (
    <SwitchPrimitive.Root
      dir="ltr"
      className={cn(
        'relative inline-flex h-10 w-[4.25rem] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-sand-300 transition-colors data-[state=checked]:bg-teal',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-8 translate-x-0.5 rounded-full bg-white shadow-soft transition-transform data-[state=checked]:translate-x-[1.85rem]" />
    </SwitchPrimitive.Root>
  );
}
