import { useCallback, useEffect, useState } from "react";
import { Anchor, RefreshCw, TriangleAlert } from "lucide-react";
import Sidebar from "./components/layout/Sidebar.jsx";
import IssueFormModal from "./components/issues/IssueFormModal.jsx";
import Dashboard from "./features/dashboard/Dashboard.jsx";
import IssuesPage from "./features/issues/IssuesPage.jsx";
import { issuesApi } from "./lib/issuesApi.js";

export default function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [activePage, setActivePage] = useState("overview");
  const [modalIssue, setModalIssue] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const loadIssues = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    setLoadError("");
    try {
      setIssues(await issuesApi.list());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      if (!quiet) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => loadIssues(), 0);
    return () => window.clearTimeout(timeout);
  }, [loadIssues]);
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const openCreate = () => { setModalIssue(null); setModalOpen(true); };
  const openEdit = (issue) => { setModalIssue(issue); setModalOpen(true); };
  const closeModal = () => { if (!saving) setModalOpen(false); };

  const saveIssue = async (data) => {
    setSaving(true);
    try {
      if (modalIssue) {
        const updated = await issuesApi.update(modalIssue._id || modalIssue.id, data);
        setIssues((current) => current.map((item) => (item._id || item.id) === (updated._id || updated.id) ? updated : item));
        setToast("Issue updated successfully.");
      } else {
        const created = await issuesApi.create(data);
        setIssues((current) => [created, ...current]);
        setToast("Issue created successfully.");
      }
      setModalOpen(false);
      await loadIssues(true);
    } catch (error) {
      setToast(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteIssue = async (issue) => {
    if (!window.confirm(`Delete “${issue.title}”? This action cannot be undone.`)) return;
    try {
      await issuesApi.remove(issue._id || issue.id);
      setIssues((current) => current.filter((item) => (item._id || item.id) !== (issue._id || issue.id)));
      setToast("Issue deleted successfully.");
      await loadIssues(true);
    } catch (error) {
      setToast(error.message);
    }
  };

  return <div className="app-shell">
    <Sidebar activePage={activePage} onNavigate={setActivePage} onNewIssue={openCreate} />
    <main className="main-workspace">
      <header className="mobile-header"><span className="brand-mark"><Anchor size={17} /></span><strong>issuedock</strong><button className="mobile-new" onClick={openCreate}>+ New</button></header>
      <div className="content-area">
        {loadError && <div className="error-banner" role="alert"><TriangleAlert size={18} /><span>{loadError}</span><button onClick={() => loadIssues()}><RefreshCw size={15} /> Retry</button></div>}
        {loading ? <div className="loading-state"><span className="loading-spinner" /><strong>Loading your workspace</strong><span>Connecting to your issues…</span></div> : activePage === "overview" ? <Dashboard issues={issues} onNavigate={setActivePage} onNewIssue={openCreate} onEdit={openEdit} onDelete={deleteIssue} /> : <IssuesPage issues={issues} onNewIssue={openCreate} onEdit={openEdit} onDelete={deleteIssue} />}
      </div>
      <footer className="workspace-footer"><span>IssueDock</span><span>Keep the work moving.</span></footer>
    </main>
    {modalOpen && <IssueFormModal key={modalIssue?._id || modalIssue?.id || "new-issue"} issue={modalIssue} onClose={closeModal} onSubmit={saveIssue} saving={saving} />}
    {toast && <div className={`toast ${toast.includes("successfully") ? "toast-success" : "toast-error"}`} role="status">{toast}</div>}
  </div>;
}
