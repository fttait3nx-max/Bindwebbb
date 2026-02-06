
export interface IStorage {
  // Add any storage methods here if needed in the future
}

export class MemStorage implements IStorage {
  constructor() {
    // Memory storage initialization
  }
}

export const storage = new MemStorage();
