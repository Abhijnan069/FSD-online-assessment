import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "members.json");

// Initialize directory and file if they don't exist
const initDB = () => {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
  }
};

export const Member = {
  find: async () => {
    initDB();
    const data = fs.readFileSync(dbPath, "utf8");
    return JSON.parse(data);
  },
  findById: async (id) => {
    initDB();
    const data = fs.readFileSync(dbPath, "utf8");
    const members = JSON.parse(data);
    return members.find(m => m.id === id);
  },
  create: async (memberData) => {
    initDB();
    const data = fs.readFileSync(dbPath, "utf8");
    const members = JSON.parse(data);
    const newMember = {
      id: Date.now().toString(),
      ...memberData,
      createdAt: new Date().toISOString()
    };
    members.push(newMember);
    fs.writeFileSync(dbPath, JSON.stringify(members, null, 2));
    return newMember;
  }
};
