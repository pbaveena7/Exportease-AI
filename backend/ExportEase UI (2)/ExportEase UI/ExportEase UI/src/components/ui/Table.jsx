import React from 'react';
import { cn } from '../../lib/cn';

export function Table({ children, className, ...props }) {
  return (
    <div className={cn('w-full overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[var(--color-surface-card)] backdrop-blur-md shadow-xs', className)}>
      <table className="w-full text-xs text-left border-collapse" {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children, className, ...props }) {
  return (
    <thead className={cn('bg-[#FAFAFA] border-b border-[#E2E8F0] text-[#64748B] font-semibold select-none', className)} {...props}>
      {children}
    </thead>
  );
}

export function TableBody({ children, className, ...props }) {
  return (
    <tbody className={cn('divide-y divide-[#E2E8F0] text-[#111827]', className)} {...props}>
      {children}
    </tbody>
  );
}

export function TableRow({ children, className, interactive = true, ...props }) {
  return (
    <tr
      className={cn(
        'transition-colors duration-150',
        interactive && 'hover:bg-[#F8FAFC] cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHead({ children, className, ...props }) {
  return (
    <th className={cn('p-3.5 text-xs font-semibold text-[#64748B] tracking-tight whitespace-nowrap', className)} {...props}>
      {children}
    </th>
  );
}

export function TableCell({ children, className, ...props }) {
  return (
    <td className={cn('p-3.5 text-xs text-[#111827] align-middle', className)} {...props}>
      {children}
    </td>
  );
}

export default Table;
