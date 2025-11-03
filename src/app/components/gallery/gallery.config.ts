import { cva } from 'class-variance-authority';

export const galleryItemVariants = cva(
  'transition-transform duration-300 ease-out cursor-pointer will-change-transform',
  {
    variants: {
      hover: {
        zoom: 'hover:scale-[1.03]',
        float: 'hover:-translate-y-[2px]',
        shadow: 'hover:shadow-lg',
      },
      shape: {
        rounded: 'rounded-lg',
        square: 'rounded-none',
      },
    },
    defaultVariants: {
      hover: 'zoom',
      shape: 'rounded',
    },
  },
);

export const masonryGrid = cva('grid gap-4', {
  variants: {
    columns: {
      2: 'grid-cols-2 md:grid-cols-2',
      3: 'grid-cols-2 md:grid-cols-3',
      4: 'grid-cols-2 md:grid-cols-4',
    },
  },
  defaultVariants: {
    columns: 3,
  },
});
