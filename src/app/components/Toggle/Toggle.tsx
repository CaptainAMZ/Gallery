'use client';

import { cn } from '@/src/utils/cn';
import { forwardRef } from 'react';
import { thumbVariants, toggleVariants, trackVariants } from './toggle.config';
import { ToggleProps } from './Toggle.types';

const Toggle = forwardRef<HTMLInputElement, ToggleProps>((props, ref) => {
  const { size, label, checked, onChange, className } = props;
  return (
    <label className={cn(toggleVariants({ size }), 'mb-5', className)}>
      <input
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={onChange}
        ref={ref}
        aria-label={props['aria-label'] ?? label}
        {...props}
      />
      <div className={cn(trackVariants({ size }), thumbVariants({ size }))} />
      {label && (
        <span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300">
          {label}
        </span>
      )}
    </label>
  );
});

Toggle.displayName = 'Toggle';
export default Toggle;
