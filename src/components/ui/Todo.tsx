import { showTodos } from '@/lib/site'

/** Visible marker for unconfirmed content. Rendered in development only. */
export function Todo({ children }: { children?: string | null }) {
  if (!showTodos || !children) return null
  return <span className="todo-note">{children}</span>
}
