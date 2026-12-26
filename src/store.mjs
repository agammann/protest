import fs from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { resolve, join } from "node:path";
import { randomUUID } from "node:crypto";
import { projectSchema, exampleProject } from "./project.mjs";

// A preview reading the old draft can briefly block replacement on Windows.
// Keep the previous file intact and retry only the atomic rename.
async function replaceFile(tmp, dest) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fs.rename(tmp, dest);
    } catch (error) {
      if (
        process.platform !== "win32" ||
        !["EPERM", "EBUSY"].includes(error.code) ||
        attempt >= 5
      ) {
        throw error;
      }
      await delay(20 * 2 ** attempt);
    }
  }
}

export class Store {
  constructor(root) {
    this.root = resolve(root);
    this.initialProject = exampleProject();
    this.queue = Promise.resolve();
  }
  async read(name, fallback) {
    try {
      return JSON.parse(await fs.readFile(join(this.root, name), "utf8"));
    } catch (e) {
      if (e.code === "ENOENT") return fallback;
      throw new Error(
        `Cannot read ${name}. Keep a copy of the file and repair its JSON before continuing.`,
      );
    }
  }
  async write(name, data) {
    const run = this.queue.then(async () => {
      await fs.mkdir(this.root, { recursive: true });
      const dest = join(this.root, name),
        tmp = `${dest}.${randomUUID()}.tmp`;
      try {
        await fs.writeFile(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
        await replaceFile(tmp, dest);
      } catch (error) {
        await fs.rm(tmp, { force: true }).catch(() => {});
        throw error;
      }
    });
    this.queue = run.catch(() => {});
    return run;
  }
  async project() {
    return projectSchema.parse(
      await this.read("project.json", this.initialProject),
    );
  }
  async save(p) {
    p = projectSchema.parse(p);
    await this.write("project.json", p);
    return p;
  }
}
