import { cva } from 'class-variance-authority';

export const toggleVariants = cva(
  'relative inline-flex items-center cursor-pointer',
  {
    variants: {
      size: {
        sm: 'w-9 h-5',
        md: 'w-11 h-6',
        lg: 'w-14 h-7',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const trackVariants = cva(
  'peer-focus:outline-none peer-focus:ring-4 rounded-full transition-colors',
  {
    variants: {
      size: {
        sm: 'w-9 h-5',
        md: 'w-11 h-6',
        lg: 'w-14 h-7',
      },
    },
    compoundVariants: [
      { size: 'sm', className: 'bg-gray-200 dark:bg-gray-700' },
      { size: 'md', className: 'bg-gray-200 dark:bg-gray-700' },
      { size: 'lg', className: 'bg-gray-200 dark:bg-gray-700' },
      {
        size: 'sm',
        className:
          'peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800',
      },
      {
        size: 'md',
        className:
          'peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800',
      },
      {
        size: 'lg',
        className:
          'peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800',
      },
    ],
    defaultVariants: {
      size: 'md',
    },
  },
);

export const thumbVariants = cva(
  'after:content-[""] after:absolute after:transition-all after:rounded-full after:border after:border-gray-300 after:bg-white dark:after:border-gray-600',
  {
    variants: {
      size: {
        sm: 'after:top-[2px] after:start-[2px] after:h-4 after:w-4 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full',
        md: 'after:top-[2px] after:start-[2px] after:h-5 after:w-5 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full',
        lg: 'after:top-0.5 after:start-[4px] after:h-6 after:w-6 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);
