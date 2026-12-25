import { Anchor, CircleHelp, LayoutDashboard, Plus, Settings2, TicketCheck } from "lucide-react";

export default function Sidebar({ activePage, onNavigate, onNewIssue }) {
  const navigation = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "issues", label: "Issues", icon: TicketCheck },
  ];

  return (
    <aside className="sidebar">
      <a className="brand" href="#overview" onClick={(event) => { event.preventDefault(); onNavigate("overview"); }}>
        <span className="brand-mark"><Anchor size={19} strokeWidth={2.5} /></span>
        <span>issue<span className="brand-light">dock</span></span>
      </a>
      <div className="workspace-switcher">
        <span className="workspace-avatar">W</span>
        <span className="workspace-copy"><strong>Workspace</strong><small>Personal workspace</small></span>
        <span className="switcher-dots">•••</span>
      </div>
      <div className="nav-heading">WORKSPACE</div>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-item ${activePage === id ? "active" : ""}`} onClick={() => onNavigate(id)}>
            <Icon size={17} /> <span>{label}</span>
          </button>
        ))}
      </nav>
      <button className="sidebar-new" onClick={onNewIssue}><Plus size={17} /> New issue</button>
      <div className="sidebar-bottom">
        <button className="nav-item"><CircleHelp size={17} /><span>Help & support</span></button>
        <button className="nav-item"><Settings2 size={17} /><span>Settings</span></button>
        <div className="profile-card">
          <div className="profile-avatar">V</div>
          <div className="profile-copy"><strong>Vishnu</strong><small>Workspace member</small></div>
          <span className="profile-menu">•••</span>
        </div>
      </div>
    </aside>
  );
}
