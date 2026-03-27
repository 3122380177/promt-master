/**
 * Container Component
 * 
 * Responsive container cho layout với max-width presets
 * 
 * Usage:
 * import { Container } from './components/ds/Container';
 * 
 * <Container size="lg" padding="md">
 *   Content here
 * </Container>
 */

import { cn } from '../ui/utils';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ContainerPadding = 'none' | 'sm' | 'md' | 'lg';

interface ContainerProps {
  children: React.ReactNode;
  size?: ContainerSize;
  padding?: ContainerPadding;
  className?: string;
  as?: 'div' | 'main' | 'section' | 'article';
}

const sizeClasses: Record<ContainerSize, string> = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[1400px]',
  full: 'max-w-full',
};

const paddingClasses: Record<ContainerPadding, string> = {
  none: '',
  sm: 'px-4 py-4',
  md: 'px-6 py-6',
  lg: 'px-8 py-8',
};

export function Container({
  children,
  size = 'lg',
  padding = 'md',
  className,
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full',
        sizeClasses[size],
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </Component>
  );
}
