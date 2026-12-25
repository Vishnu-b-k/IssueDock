import mongoose from "mongoose";
import Issue from "./issue.model.js";

const isValidId = (id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id);

export const createIssue = (issueData) => Issue.create(issueData);

export const getAllIssues = ({ status, priority, category, search } = {}) => {
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (category) filter.category = category;
  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const expression = new RegExp(escapedSearch, "i");
    filter.$or = [{ title: expression }, { description: expression }];
  }
  return Issue.find(filter).sort({ createdAt: -1 });
};

export const getIssueById = (id) => {
  if (!isValidId(id) || !mongoose.isValidObjectId(id)) return null;
  return Issue.findById(id);
};

export const updateIssue = (id, issueData) => {
  if (!isValidId(id) || !mongoose.isValidObjectId(id)) return null;
  return Issue.findByIdAndUpdate(id, issueData, { new: true, runValidators: true });
};

export const deleteIssue = (id) => {
  if (!isValidId(id) || !mongoose.isValidObjectId(id)) return null;
  return Issue.findByIdAndDelete(id);
};
