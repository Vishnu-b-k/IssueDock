import * as issueService from "./issue.service.js";
import { validateIssueFilters, validateIssueInput } from "./issue.validation.js";

const badRequest = (res, errors) => res.status(400).json({ success: false, message: "Invalid request", errors });

export const createIssue = async (req, res, next) => {
  const result = validateIssueInput(req.body);
  if (!result.isValid) return badRequest(res, result.errors);
  try {
    const issue = await issueService.createIssue(result.data);
    return res.status(201).json({ success: true, message: "Issue created successfully", data: issue });
  } catch (error) { return next(error); }
};

export const getAllIssues = async (req, res, next) => {
  const result = validateIssueFilters(req.query);
  if (!result.isValid) return badRequest(res, result.errors);
  try {
    const issues = await issueService.getAllIssues(result.data);
    return res.status(200).json({ success: true, message: "Issues retrieved successfully", count: issues.length, data: issues });
  } catch (error) { return next(error); }
};

export const getIssueById = async (req, res, next) => {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) return badRequest(res, { id: "Issue ID must be a valid MongoDB ObjectId" });
  try {
    const issue = await issueService.getIssueById(req.params.id);
    if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
    return res.status(200).json({ success: true, message: "Issue retrieved successfully", data: issue });
  } catch (error) { return next(error); }
};

export const updateIssue = async (req, res, next) => {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) return badRequest(res, { id: "Issue ID must be a valid MongoDB ObjectId" });
  const result = validateIssueInput(req.body, true);
  if (!result.isValid) return badRequest(res, result.errors);
  try {
    const issue = await issueService.updateIssue(req.params.id, result.data);
    if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
    return res.status(200).json({ success: true, message: "Issue updated successfully", data: issue });
  } catch (error) { return next(error); }
};

export const deleteIssue = async (req, res, next) => {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) return badRequest(res, { id: "Issue ID must be a valid MongoDB ObjectId" });
  try {
    const issue = await issueService.deleteIssue(req.params.id);
    if (!issue) return res.status(404).json({ success: false, message: "Issue not found" });
    return res.status(200).json({ success: true, message: "Issue deleted successfully", data: issue });
  } catch (error) { return next(error); }
};
