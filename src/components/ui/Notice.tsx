import type { ReactNode } from "react";
export default function Notice({ children }: { children: ReactNode }) { return <aside className="notice">{children}</aside>; }
