import test from "node:test";
import assert from "node:assert/strict";
import { validateIssueInput } from "../src/modules/issues/issue.validation.js";

const validIssue = { title: " Fix login ", description: " Add a reset flow " };

test("accepts valid creation data and trims strings", () => {
  const result = validateIssueInput(validIssue);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.data, { title: "Fix login", description: "Add a reset flow" });
});

test("requires title and description during creation", () => {
  assert.ok(validateIssueInput({ description: "Details" }).errors.title);
  assert.ok(validateIssueInput({ title: "Valid title" }).errors.description);
});

test("rejects invalid enum values", () => {
  assert.ok(validateIssueInput({ ...validIssue, status: "Pending" }).errors.status);
  assert.ok(validateIssueInput({ ...validIssue, priority: "Urgent" }).errors.priority);
  assert.ok(validateIssueInput({ ...validIssue, category: "Incident" }).errors.category);
});

test("rejects a title over 120 characters", () => {
  assert.ok(validateIssueInput({ ...validIssue, title: "x".repeat(121) }).errors.title);
});

test("rejects empty update requests", () => {
  assert.ok(validateIssueInput({}, true).errors.body);
});

test("rejects unknown fields", () => {
  assert.ok(validateIssueInput({ ...validIssue, owner: "someone" }).errors.owner);
});
