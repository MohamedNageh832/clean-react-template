import { Table, UpdateSpec } from "dexie";

export class Repository<T> {
  constructor(protected table: Table<T, string>) {}

  add(item: T) {
    return this.table.add(item);
  }

  getAll(page: number = 1, limit: number = 10) {
    const offset = (page - 1) * limit;
    return this.table.limit(limit).offset(offset).toArray();
  }

  getById(id: string) {
    return this.table.get(id);
  }

  update(id: string, changes: UpdateSpec<T>) {
    return this.table.update(id, changes);
  }

  delete(id: string) {
    return this.table.delete(id);
  }

  search(key: keyof T, q: string) {
    const parsedQ = q.toLowerCase().trim();
    return this.table.filter((record) => record[key] === parsedQ).toArray();
  }
}
