'use client'

import type { VariantProps } from 'class-variance-authority'
import type { buttonVariants } from '@/button'
import * as React from 'react'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './command'
import { Button } from './button'
import { cn } from '@/lib/utils'

interface Option {
  value: string
  label: string
}
interface BaseProps {
  options: Option[]
  value?: string
  onChange?: React.Dispatch<string>
  placeholder?: string
}
type ButtonProps = React.ComponentProps<'button'> & VariantProps<typeof buttonVariants>

type ComboboxProps = BaseProps & Omit<ButtonProps, 'value' | 'onChange'>

function Combobox({
  options,
  value: value,
  onChange,
  className,
  placeholder = 'Select',
  ...restProps
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const Icon = open ? ChevronUp : ChevronDown

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          {...restProps}
          variant='outline'
          role='combobox'
          aria-expanded={open}
          className={cn(
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive justify-between font-normal hover:bg-white',
            { 'text-muted-foreground hover:text-muted-foreground': !value },
            {
              'border-ring ring-ring/50 ring-[3px]': open,
            },
            className
          )}
        >
          {value ? options.find((opt) => opt.value === value)?.label : placeholder}
          <div className='flex items-center gap-2'>
            {value && (
              <span
                className='opacity-50 hover:cursor-pointer hover:opacity-100'
                onClick={(e) => {
                  e.preventDefault()
                  onChange?.('')
                }}
              >
                <X />
              </span>
            )}
            <Icon className='opacity-50' />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-(--radix-popover-trigger-width) p-0'>
        <Command>
          <CommandInput placeholder='Search' className='h-9' />
          <CommandList>
            <CommandEmpty>No Data</CommandEmpty>
            <CommandGroup>
              {options.map((opt) => (
                <CommandItem
                  key={opt.value}
                  value={opt.value}
                  onSelect={(currentValue) => {
                    onChange?.(currentValue === value ? '' : currentValue)
                    setOpen(false)
                  }}
                  className={cn('hover:bg-accent! wrap-anywhere data-[selected=true]:bg-white', {
                    'bg-accent!': value === opt.value,
                  })}
                  keywords={[opt.label]}
                >
                  {opt.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { Combobox }
export type { ComboboxProps }
