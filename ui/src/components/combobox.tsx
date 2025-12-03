'use client'

import { useEffect, useState } from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'
import { cn } from '~/lib/utils'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '~/components/command'
import { Button } from '~/components/button'

interface ComboboxItem {
  value: string
  label: string
}

interface ComboboxProps<T extends ComboboxItem> {
  onSelect?: (value: string) => void
  selected?: string
  items: T[]
  popover?: React.ComponentProps<typeof Popover>
  popoverContent?: React.ComponentProps<typeof PopoverContent>
  popoverTrigger?: React.ComponentProps<typeof Button>
  command?: React.ComponentProps<typeof Command>
  commandInput?: React.ComponentProps<typeof CommandInput>
  commandList?: React.ComponentProps<typeof CommandList>
  commandEmpty?: React.ComponentProps<typeof CommandEmpty>
  commandGroup?: React.ComponentProps<typeof CommandGroup>
  commandItem?: Omit<React.ComponentProps<typeof CommandItem>, 'key' | 'children'>
}

function Combobox<T extends ComboboxItem>({
  onSelect,
  selected,
  items,
  popover,
  popoverTrigger,
  popoverContent,
  command,
  commandInput,
  commandList,
  commandEmpty,
  commandGroup,
  commandItem,
}: ComboboxProps<T>) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(selected ?? '')
  const stateOpen = popover?.open ?? open
  const setStateOpen = popover?.onOpenChange ?? setOpen

  // Sync local state with controlled state. Be careful!
  // Either null/undefined considered as uncontrolled and it will be untracked.
  useEffect(() => {
    if (typeof selected === 'string') {
      setValue(selected)
    }
  }, [selected])

  return (
    <Popover {...popover} open={stateOpen} onOpenChange={setStateOpen}>
      <PopoverTrigger asChild>
        <Button
          {...popoverTrigger}
          variant={popoverTrigger?.variant ?? 'outline'}
          role='combobox'
          aria-expanded={stateOpen}
          className={cn(
            'w-full justify-between font-normal in-data-[slot=popover-content]:text-[93.75%]',
            (!popoverTrigger?.variant || popoverTrigger?.variant === 'outline') &&
              'hover:bg-transparent',
            popoverTrigger?.className
          )}
        >
          <span className={cn('overflow-hidden', !value && 'opacity-60')}>
            {items.find((item) => item.value === value)?.label ??
              popoverTrigger?.children ??
              'Select item...'}
          </span>
          <ChevronsUpDown className='opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        {...popoverContent}
        className={cn('w-(--radix-popover-trigger-width) p-0', popoverContent?.className)}
      >
        <Command
          {...command}
          filter={(value, search) =>
            Number(
              !!items
                .find((opt) => opt.value === value)
                ?.label.toLowerCase()
                .trim()
                .includes(search.toLowerCase().trim())
            )
          }
        >
          <CommandInput
            {...commandInput}
            placeholder={commandInput?.placeholder ?? 'Search item...'}
            className={cn('h-9', commandInput?.className)}
          />
          <CommandList {...commandList}>
            <CommandEmpty {...commandEmpty}>
              {commandEmpty?.children ?? 'No framework found.'}
            </CommandEmpty>
            <CommandGroup {...commandGroup}>
              {items.map((item) => (
                <CommandItem
                  key={item.value}
                  {...commandItem}
                  value={item.value}
                  onSelect={(currentValue) => {
                    const updatedValue = currentValue === value ? '' : currentValue

                    // Local state
                    setValue(updatedValue)
                    setOpen(false)

                    // Callback
                    onSelect?.(updatedValue)
                  }}
                >
                  {item.label}
                  <Check
                    className={cn('ml-auto', value === item.value ? 'opacity-100' : 'opacity-0')}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { Combobox, type ComboboxProps, type ComboboxItem }
