/**
 * Grid Component
 * 
 * Responsive grid layout với các presets phổ biến
 * Hỗ trợ auto-fit và auto-fill cho responsive behavior
 * 
 * Usage:
 * import { Grid } from './components/ds/Grid';
 * 
 * <Grid cols={3} gap="md">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * </Grid>
 * 
 * <Grid responsive="auto-fit" minItemWidth="250px">
 *   // Items sẽ tự động điều chỉnh số cột
 * </Grid>
 */

import { cn } from '../ui/utils';

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12;
export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type GridResponsive = 'auto-fit' | 'auto-fill' | 'manual';

interface GridProps {
  children: React.ReactNode;
  cols?: GridCols;
  gap?: GridGap;
  className?: string;
  responsive?: GridResponsive;
  minItemWidth?: string;
  // Responsive breakpoints
  colsSm?: GridCols;
  colsMd?: GridCols;
  colsLg?: GridCols;
}

const colsClasses: Record<GridCols, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
};

const colsSmClasses: Record<GridCols, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  5: 'sm:grid-cols-5',
  6: 'sm:grid-cols-6',
  12: 'sm:grid-cols-12',
};

const colsMdClasses: Record<GridCols, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  5: 'md:grid-cols-5',
  6: 'md:grid-cols-6',
  12: 'md:grid-cols-12',
};

const colsLgClasses: Record<GridCols, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
  12: 'lg:grid-cols-12',
};

const gapClasses: Record<GridGap, string> = {
  none: 'gap-0',
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

export function Grid({
  children,
  cols = 1,
  gap = 'md',
  className,
  responsive = 'manual',
  minItemWidth = '250px',
  colsSm,
  colsMd,
  colsLg,
}: GridProps) {
  if (responsive === 'auto-fit' || responsive === 'auto-fill') {
    return (
      <div
        className={cn('grid', gapClasses[gap], className)}
        style={{
          gridTemplateColumns: `repeat(${responsive}, minmax(${minItemWidth}, 1fr))`,
        }}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid',
        colsClasses[cols],
        colsSm && colsSmClasses[colsSm],
        colsMd && colsMdClasses[colsMd],
        colsLg && colsLgClasses[colsLg],
        gapClasses[gap],
        className
      )}
    >
      {children}
    </div>
  );
}
