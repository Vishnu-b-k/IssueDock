import { ArrowUpRight, MoreHorizontal, Pencil, Trash2 } from "lucide-react";

const formatDate = (value) => {
  if (!value || Number.isNaN(new Date(value).getTime())) return "—";
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(value));
};

export function StatusBadge({ status = "Open" }) {
  const tone = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`badge status-${tone}`}><span className="badge-dot" />{status}</span>;
}

export function PriorityBadge({ priority = "Medium" }) {
  return <span className={`priority priority-${priority.toLowerCase()}`}><span className="priority-lines">▮▮▮</span>{priority}</span>;
}

export default function IssueTable({ issues, onEdit, onDelete, compact = false }) {
  if (!issues.length) return <div className="table-empty"><span className="empty-icon"><MoreHorizontal size={20} /></span><strong>No issues found</strong><p>Try changing your filters or create a new issue.</p></div>;
  return (
    <div className="table-scroll"><table className={compact ? "issue-table compact-table" : "issue-table"}>
      <thead><tr><th>Issue</th><th>Category</th><th>Priority</th><th>Status</th><th>Created</th><th><span className="sr-only">Actions</span></th></tr></thead>
      <tbody>{issues.map((issue) => <tr key={issue._id || issue.id}>
        <td className="issue-cell"><span className="issue-key">ISS-{String(issue._id || issue.id || "").slice(-5).toUpperCase()}</span><strong>{issue.title}</strong><p>{issue.description}</p></td>
        <td><span className={`category-label category-${(issue.category || "bug").toLowerCase()}`}>{issue.category}</span></td>
        <td><PriorityBadge priority={issue.priority} /></td>
        <td><StatusBadge status={issue.status} /></td>
        <td className="date-cell">{formatDate(issue.createdAt)}</td>
        <td><div className="row-actions"><button className="row-action" onClick={() => onEdit(issue)} aria-label={`Edit ${issue.title}`} title="Edit"><Pencil size={15} /></button><button className="row-action danger-action" onClick={() => onDelete(issue)} aria-label={`Delete ${issue.title}`} title="Delete"><Trash2 size={15} /></button>{compact && <ArrowUpRight className="row-arrow" size={15} />}</div></td>
      </tr>)}</tbody>
    </table></div>
  );
}
