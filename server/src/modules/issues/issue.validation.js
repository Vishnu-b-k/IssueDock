
const allowedStatuses = ["Open", "In Progress", "Resolved", "Closed"];
const allowedPriorities = ["Low", "Medium", "High", "Critical"];
const allowedCategories = ["Bug", "Feature", "Task"];
const allowedFields = new Set(["title", "description", "status", "priority", "category"]);

export const validateIssueInput = (data, isUpdate = false) => {
  const errors = {};
  const normalized = {};

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { isValid: false, errors: { body: "Request body must be a JSON object" }, data: normalized };
  }

  for (const field of Object.keys(data)) {
    if (!allowedFields.has(field)) errors[field] = "This field is not supported";
  }

  if (isUpdate && Object.keys(data).length === 0) {
    errors.body = "At least one issue field must be provided";
  }

  if (!isUpdate || data.title !== undefined) {
    if (typeof data.title !== "string") {
      errors.title = "Title is required and must be a string";
    } else if (data.title.trim().length < 3) {
      errors.title = "Title must contain at least 3 characters";
    } else if (data.title.trim().length > 120) {
      errors.title = "Title cannot exceed 120 characters";
    } else {
      normalized.title = data.title.trim();
    }
  }

  if (!isUpdate || data.description !== undefined) {
    if (typeof data.description !== "string") {
      errors.description = "Description is required and must be a string";
    } else if (!data.description.trim()) {
      errors.description = "Description is required";
    } else if (data.description.trim().length > 2000) {
      errors.description = "Description cannot exceed 2000 characters";
    } else {
      normalized.description = data.description.trim();
    }
  }

  if (data.status !== undefined) {
    if (typeof data.status !== "string" || !allowedStatuses.includes(data.status)) errors.status = `Status must be one of: ${allowedStatuses.join(", ")}`;
    else normalized.status = data.status;
  }

  if (data.priority !== undefined) {
    if (typeof data.priority !== "string" || !allowedPriorities.includes(data.priority)) errors.priority = `Priority must be one of: ${allowedPriorities.join(", ")}`;
    else normalized.priority = data.priority;
  }

  if (data.category !== undefined) {
    if (typeof data.category !== "string" || !allowedCategories.includes(data.category)) errors.category = `Category must be one of: ${allowedCategories.join(", ")}`;
    else normalized.category = data.category;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    data: normalized
  };
};

export const validateIssueFilters = (query) => {
  const errors = {};
  const filters = {};
  const allowedQueryFields = new Set(["status", "priority", "category", "search"]);
  for (const field of Object.keys(query)) {
    if (!allowedQueryFields.has(field)) errors[field] = "This query parameter is not supported";
  }
  const choices = { status: allowedStatuses, priority: allowedPriorities, category: allowedCategories };
  for (const [field, values] of Object.entries(choices)) {
    if (query[field] === undefined) continue;
    if (typeof query[field] !== "string" || !values.includes(query[field])) errors[field] = `${field} must be one of: ${values.join(", ")}`;
    else filters[field] = query[field];
  }
  if (query.search !== undefined) {
    if (typeof query.search !== "string") errors.search = "Search must be a string";
    else filters.search = query.search.trim();
  }
  return { isValid: Object.keys(errors).length === 0, errors, data: filters };
};
