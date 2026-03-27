/**
 * Menu Component
 * 
 * Dropdown menu với các items và actions
 * Built trên Radix UI DropdownMenu với custom styling
 * 
 * Usage:
 * import { Menu, MenuItem, MenuSeparator } from './components/ds/Menu';
 * 
 * <Menu trigger={<button>Open Menu</button>}>
 *   <MenuItem icon={User} onSelect={() => {}}>Profile</MenuItem>
 *   <MenuItem icon={Settings} onSelect={() => {}}>Settings</MenuItem>
 *   <MenuSeparator />
 *   <MenuItem icon={LogOut} variant="destructive" onSelect={() => {}}>
 *     Logout
 *   </MenuItem>
 * </Menu>
 */

import * as DropdownMenu from '@radix-ui/react-dropdown-menu@2.1.4';
import { cn } from '../ui/utils';
import { LucideIcon } from 'lucide-react';
import { Check } from 'lucide-react';

interface MenuProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
}

interface MenuItemProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  onSelect?: () => void;
  variant?: 'default' | 'destructive';
  disabled?: boolean;
  checked?: boolean;
}

export function Menu({ trigger, children, align = 'end', side = 'bottom' }: MenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        {trigger}
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          side={side}
          className={cn(
            'z-50 min-w-[200px] rounded-lg border border-gray-200 bg-white p-1 shadow-lg',
            'animate-in fade-in-80 data-[side=top]:slide-in-from-bottom-2 data-[side=bottom]:slide-in-from-top-2'
          )}
          sideOffset={4}
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function MenuItem({
  children,
  icon: Icon,
  onSelect,
  variant = 'default',
  disabled = false,
  checked,
}: MenuItemProps) {
  return (
    <DropdownMenu.Item
      onSelect={onSelect}
      disabled={disabled}
      className={cn(
        'flex items-center gap-2 px-3 py-2 text-sm rounded-md cursor-pointer outline-none transition-colors',
        'focus:bg-gray-100',
        variant === 'default' && 'text-gray-900',
        variant === 'destructive' && 'text-red-600 focus:bg-red-50',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      <span className="flex-1">{children}</span>
      {checked && <Check className="h-4 w-4 shrink-0" />}
    </DropdownMenu.Item>
  );
}

export function MenuSeparator() {
  return <DropdownMenu.Separator className="my-1 h-px bg-gray-200" />;
}

export function MenuLabel({ children }: { children: React.ReactNode }) {
  return (
    <DropdownMenu.Label className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
      {children}
    </DropdownMenu.Label>
  );
}
