import { VariantProps } from 'class-variance-authority';
import { InputHTMLAttributes } from 'react';
import { toggleVariants } from './toggle.config';

export type ToggleProps = InputHTMLAttributes<HTMLInputElement> &
  VariantProps<typeof toggleVariants> & {
    label?: string;
  };
