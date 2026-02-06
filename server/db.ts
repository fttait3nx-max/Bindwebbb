
// This file is kept as a placeholder since we are using in-memory storage.
// The user requested to use internal files/memory only, so no external database connection is required.
import * as schema from "@shared/schema";

// Exporting dummy db object to satisfy imports if any, but it won't be used
export const db = {
  select: () => ({ from: () => [] }),
  insert: () => ({ values: () => ({ returning: () => [] }) }),
  update: () => ({ set: () => ({ where: () => ({ returning: () => [] }) }) }),
  delete: () => ({ where: () => {} }),
} as any;
