/**
 * Stack Component
 * 
 * Flexbox layout component cho vertical và horizontal stacking
 * Với spacing và alignment options
 * 
 * Usage:
 * import { Stack, HStack, VStack } from './components/ds/Stack';
 * 
 * <VStack spacing="md" align="center">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 * </VStack>
 * 
 * <HStack spacing="sm" justify="between">
 *   <div>Left</div>
 *   <div>Right</div>
 * </HStack>
 */

import { cn } from '../ui/utils';

export type StackSpacing = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch';
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

interface StackProps {
  children: React.ReactNode;
  spacing?: StackSpacing;
  align?: StackAlign;
  justify?: StackJustify;
  className?: string;
  wrap?: boolean;
  direction?: 'row' | 'column';
}

const spacingClasses: Record<StackSpacing, string> = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

const alignClasses: Record<StackAlign, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

const justifyClasses: Record<StackJustify, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};

export function Stack({
  children,
  spacing = 'md',
  align = 'stretch',
  justify = 'start',
  className,
  wrap = false,
  direction = 'column',
}: StackProps) {
  return (
    <div
      className={cn(
        'flex',
        direction === 'column' ? 'flex-col' : 'flex-row',
        spacingClasses[spacing],
        alignClasses[align],
        justifyClasses[justify],
        wrap && 'flex-wrap',
        className
      )}
    >
      {children}
    </div>
  );
}

export function VStack(props: Omit<StackProps, 'direction'>) {
  return <Stack {...props} direction="column" />;
}

export function HStack(props: Omit<StackProps, 'direction'>) {
  return <Stack {...props} direction="row" />;
}
