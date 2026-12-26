import type { ReactNode } from "react";

interface NoticeProps {
  children: ReactNode;
}

export default function Notice({ children }: NoticeProps) {
  return (
    <aside className="notice" aria-label="Information">
      {children}
    </aside>
  );
}