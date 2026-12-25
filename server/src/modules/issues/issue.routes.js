import { Router } from "express";
import { createIssue, deleteIssue, getAllIssues, getIssueById, updateIssue } from "./issue.controller.js";

const router = Router();

router.post("/", createIssue);
router.get("/", getAllIssues);
router.get("/:id", getIssueById);
router.patch("/:id", updateIssue);
router.delete("/:id", deleteIssue);

export default router;
