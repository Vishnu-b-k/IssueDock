import { useMemo, useState } from "react";
import { ListFilter, Plus, Search, X } from "lucide-react";
import IssueTable from "../../components/issues/IssueTable.jsx";

export default function IssuesPage({ issues, onNewIssue, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("");
  const filtered = useMemo(() => [...issues].filter((issue) => {
    const text = `${issue.title || ""} ${issue.description || ""}`.toLowerCase();
    return (!search || text.includes(search.trim().toLowerCase())) && (!status || issue.status === status) && (!priority || issue.priority === priority) && (!category || issue.category === category);
  }).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)), [issues, search, status, priority, category]);
  const hasFilters = Boolean(search || status || priority || category);
  const clear = () => { setSearch(""); setStatus(""); setPriority(""); setCategory(""); };

  return <>
    <div className="page-heading"><div><p className="eyebrow">WORKSPACE / ISSUES</p><h1>Issues</h1><p className="page-subtitle">Track, prioritize, and resolve work across your workspace.</p></div><button className="button button-primary" onClick={onNewIssue}><Plus size={17} /> New issue</button></div>
    <section className="panel issues-panel"><div className="issues-toolbar"><div className="toolbar-title"><span className="toolbar-icon"><ListFilter size={18} /></span><div><strong>All issues</strong><small>{filtered.length} {filtered.length === 1 ? "issue" : "issues"}</small></div></div><div className="filter-controls"><label className="search-field"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search issues…" aria-label="Search title and description" />{search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={14} /></button>}</label>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status"><option value="">All statuses</option>{["Open", "In Progress", "Resolved", "Closed"].map((item) => <option key={item}>{item}</option>)}</select>
        <select value={priority} onChange={(event) => setPriority(event.target.value)} aria-label="Filter by priority"><option value="">All priorities</option>{["Low", "Medium", "High", "Critical"].map((item) => <option key={item}>{item}</option>)}</select>
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by category"><option value="">All categories</option>{["Bug", "Feature", "Task"].map((item) => <option key={item}>{item}</option>)}</select>
        {hasFilters && <button className="clear-filters" onClick={clear}>Clear</button>}</div></div>
      <IssueTable issues={filtered} onEdit={onEdit} onDelete={onDelete} />
      <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{issues.length}</strong> issues</span><span>Sorted by newest first</span></div>
    </section>
  </>;
}
