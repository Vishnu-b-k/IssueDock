import { ArrowRight, CircleAlert, CircleCheck, CircleDot, ListTodo, Plus } from "lucide-react";
import IssueTable, { PriorityBadge } from "../../components/issues/IssueTable.jsx";

export default function Dashboard({ issues, onNavigate, onNewIssue, onEdit, onDelete }) {
  const stats = [
    { label: "Total issues", value: issues.length, icon: ListTodo, tone: "blue" },
    { label: "Open", value: issues.filter((issue) => issue.status === "Open").length, icon: CircleDot, tone: "amber" },
    { label: "In progress", value: issues.filter((issue) => issue.status === "In Progress").length, icon: CircleAlert, tone: "violet" },
    { label: "Resolved", value: issues.filter((issue) => issue.status === "Resolved").length, icon: CircleCheck, tone: "green" },
  ];
  const critical = issues.filter((issue) => issue.priority === "Critical").length;
  const statusData = [
    { label: "Open", color: "#dfa83a", count: stats[1].value },
    { label: "In Progress", color: "#7c70d6", count: stats[2].value },
    { label: "Resolved", color: "#3d9c78", count: stats[3].value },
    { label: "Closed", color: "#99a2af", count: issues.filter((issue) => issue.status === "Closed").length },
  ];
  const recent = [...issues].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 5);

  return <>
    <div className="page-heading"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Good to see you, Vishnu <span className="wave">✦</span></h1><p className="page-subtitle">Here’s what’s happening across your issues today.</p></div><button className="button button-primary" onClick={onNewIssue}><Plus size={17} /> New issue</button></div>
    <section className="stats-grid" aria-label="Issue statistics">
      {stats.map(({ label, value, icon: Icon, tone }) => <article className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={18} /></div><div className="stat-label">{label}</div><div className="stat-number">{value}</div><div className="stat-note">Across all tracked issues</div></article>)}
    </section>
    <section className="dashboard-grid">
      <article className="panel status-panel"><div className="panel-heading"><div><h2>Issue overview</h2><p>Status breakdown</p></div><button className="link-button" onClick={() => onNavigate("issues")}>View issues <ArrowRight size={15} /></button></div>
        <div className="overview-total"><strong>{issues.length}</strong><span>total issues</span></div>
        <div className="status-bar" aria-label="Issue status distribution">{statusData.map((item) => <span key={item.label} style={{ width: `${issues.length ? Math.max(item.count / issues.length * 100, item.count ? 2 : 0) : 0}%`, backgroundColor: item.color }} title={`${item.label}: ${item.count}`} />)}</div>
        <div className="status-legend">{statusData.map((item) => <div key={item.label}><span className="legend-dot" style={{ backgroundColor: item.color }} /><span>{item.label}</span><strong>{item.count}</strong></div>)}</div>
      </article>
      <article className="panel critical-panel"><div className="critical-top"><div className="stat-icon red"><CircleAlert size={18} /></div><span className="critical-kicker">NEEDS ATTENTION</span></div><h2>{critical}</h2><p>Critical priority {critical === 1 ? "issue" : "issues"} need{critical === 1 ? "s" : ""} attention.</p><button className="critical-link" onClick={() => onNavigate("issues")}>Review issues <ArrowRight size={15} /></button><div className="critical-decoration"><span /><span /><span /></div></article>
    </section>
    <section className="panel recent-panel"><div className="panel-heading"><div><h2>Recently created</h2><p>The latest issues added to your workspace</p></div><button className="link-button" onClick={() => onNavigate("issues")}>All issues <ArrowRight size={15} /></button></div>
      {recent.length ? <div className="recent-list">{recent.slice(0, 4).map((issue) => <div className="recent-item" key={issue._id || issue.id}><span className={`recent-category ${(issue.category || "bug").toLowerCase()}`}>{issue.category?.slice(0, 1)}</span><div className="recent-copy"><strong>{issue.title}</strong><small>{issue.category} · {issue.status}</small></div><PriorityBadge priority={issue.priority} /><button className="row-action recent-edit" onClick={() => onEdit(issue)} aria-label={`Edit ${issue.title}`}><ArrowRight size={15} /></button></div>)}</div> : <div className="overview-empty"><div className="empty-icon"><ListTodo size={20} /></div><strong>Your issue workspace is ready</strong><p>Create an issue to start tracking work here.</p><button className="button button-outline" onClick={onNewIssue}><Plus size={15} /> Create your first issue</button></div>}
    </section>
    {issues.length > 4 && <section className="panel recent-table-panel"><div className="panel-heading"><div><h2>Latest activity</h2><p>A quick look at recent issue details</p></div><button className="link-button" onClick={() => onNavigate("issues")}>Open issue tracker <ArrowRight size={15} /></button></div><IssueTable issues={recent.slice(0, 3)} onEdit={onEdit} onDelete={onDelete} compact /></section>}
  </>;
}
