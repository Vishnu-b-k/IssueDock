import { useState } from "react";
import { X } from "lucide-react";

const initialForm = { title: "", description: "", category: "Bug", priority: "Medium", status: "Open" };
const statuses = ["Open", "In Progress", "Resolved", "Closed"];
const priorities = ["Low", "Medium", "High", "Critical"];
const categories = ["Bug", "Feature", "Task"];

export default function IssueFormModal({ issue, onClose, onSubmit, saving }) {
  const [form, setForm] = useState(() => issue ? {
    title: issue.title || "", description: issue.description || "", category: issue.category || "Bug",
    priority: issue.priority || "Medium", status: issue.status || "Open",
  } : initialForm);
  const [errors, setErrors] = useState({});

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    const title = form.title.trim();
    const description = form.description.trim();
    if (!title) nextErrors.title = "Enter a title for this issue.";
    else if (title.length < 3) nextErrors.title = "Title must be at least 3 characters.";
    else if (title.length > 120) nextErrors.title = "Title cannot exceed 120 characters.";
    if (!description) nextErrors.description = "Add a short description.";
    else if (description.length > 2000) nextErrors.description = "Description cannot exceed 2000 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    await onSubmit({ ...form, title, description });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <section className="issue-modal" role="dialog" aria-modal="true" aria-labelledby="issue-modal-title">
        <div className="modal-heading">
          <div><p className="eyebrow">ISSUE DETAILS</p><h2 id="issue-modal-title">{issue ? "Edit issue" : "Create a new issue"}</h2><p className="modal-subtitle">Add the details your team needs to move this forward.</p></div>
          <button className="icon-button" onClick={onClose} disabled={saving} aria-label="Close dialog"><X size={19} /></button>
        </div>
        <form onSubmit={submit} noValidate>
          <label className="form-label" htmlFor="issue-title">Title <span>Required</span></label>
          <input id="issue-title" name="title" value={form.title} onChange={update} maxLength={120} placeholder="e.g. Fix navigation on mobile" autoFocus aria-invalid={Boolean(errors.title)} />
          <div className={`field-foot ${errors.title ? "field-error" : ""}`}>{errors.title || `${form.title.length}/120 characters`}</div>

          <label className="form-label" htmlFor="issue-description">Description <span>Required</span></label>
          <textarea id="issue-description" name="description" value={form.description} onChange={update} maxLength={2000} rows={5} placeholder="What’s happening, and what should happen instead?" aria-invalid={Boolean(errors.description)} />
          <div className={`field-foot ${errors.description ? "field-error" : ""}`}>{errors.description || `${form.description.length}/2000 characters`}</div>

          <div className="form-grid">
            <div><label className="form-label" htmlFor="issue-category">Category</label><select id="issue-category" name="category" value={form.category} onChange={update}>{categories.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div><label className="form-label" htmlFor="issue-priority">Priority</label><select id="issue-priority" name="priority" value={form.priority} onChange={update}>{priorities.map((item) => <option key={item}>{item}</option>)}</select></div>
            <div className="form-grid-wide"><label className="form-label" htmlFor="issue-status">Status</label><select id="issue-status" name="status" value={form.status} onChange={update}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></div>
          </div>
          <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose} disabled={saving}>Cancel</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? "Saving…" : issue ? "Save changes" : "Create issue"}</button></div>
        </form>
      </section>
    </div>
  );
}
