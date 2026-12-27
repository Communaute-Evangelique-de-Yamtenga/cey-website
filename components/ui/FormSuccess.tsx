import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function FormSuccess({
  title,
  children,
  action,
  onAction,
}: {
  title: string;
  children: ReactNode;
  action: string;
  onAction: () => void;
}) {
  return (
    <div role="status" className="flex animate-fade-up flex-col items-center py-10 text-center">
      <Icon name="tick" variant="Bold" size={76} className="text-blue" />
      <h2 className="mt-5 font-display text-[32px] font-bold leading-tight text-ink">{title}</h2>
      <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-ink-muted">{children}</p>
      <Button variant="outline" size="sm" className="mt-7" onClick={onAction}>{action}</Button>
    </div>
  );
}
