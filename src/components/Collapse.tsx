import type { ReactNode } from 'react';

interface CollapseProps {
  open: boolean;
  className?: string;
  children: ReactNode;
}

/** 高さをなめらかに開閉する（スクロールで隠す部分に使う） */
export function Collapse({ open, className = '', children }: CollapseProps) {
  return (
    <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'} ${className}`}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
