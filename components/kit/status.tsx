import { type Status, statusLabel } from '@/data/site';

const colors: Record<Status, string> = {
  live: 'bg-chatcn-green',
  open: 'bg-chatcn-blue',
  progress: 'bg-chatcn-amber',
  retired: 'bg-chatcn-gray-600',
};

/** A 6px square and a word. Never the colour alone. */
export function StatusTag({ status }: { status: Status }) {
  return (
    <span className="c4 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-chatcn-fg-muted">
      <span aria-hidden="true" className={`size-1.5 ${colors[status]}`} />
      {statusLabel[status]}
    </span>
  );
}
