import fs from "fs";
import path from "path";

const DB_FILE = path.join(process.cwd(), "db.json");

export interface CardInfo {
  cardholder: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

export interface UserSubscription {
  plan: "Basic" | "Standard" | "Premium" | null;
  active: boolean;
  cardInfo?: CardInfo;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  fullName: string;
  description: string;
  experience: number;
  age: number;
  role: "user" | "admin";
  subscription: UserSubscription;
}

export interface Settings {
  email: string;
  phone: string;
}

export interface DatabaseSchema {
  users: User[];
  settings: Settings;
}

const defaultDb: DatabaseSchema = {
  users: [],
  settings: {
    email: "info@foodsupplylog.co.uk",
    phone: "+44 7448 651300",
  },
};

function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), "utf-8");
      return defaultDb;
    }
    const content = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading database:", error);
    return defaultDb;
  }
}

function writeDb(data: DatabaseSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing database:", error);
  }
}

export const db = {
  getUsers(): User[] {
    return readDb().users;
  },

  getUserByEmail(email: string): User | undefined {
    return readDb().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  saveUser(user: User): User {
    const data = readDb();
    const existingIndex = data.users.findIndex(
      (u) => u.email.toLowerCase() === user.email.toLowerCase()
    );

    if (existingIndex >= 0) {
      data.users[existingIndex] = user;
    } else {
      data.users.push(user);
    }

    writeDb(data);
    return user;
  },

  deleteUserByEmail(email: string): boolean {
    const data = readDb();
    const initialLength = data.users.length;
    data.users = data.users.filter(
      (u) => u.email.toLowerCase() !== email.toLowerCase()
    );
    writeDb(data);
    return data.users.length < initialLength;
  },

  getSettings(): Settings {
    return readDb().settings;
  },

  saveSettings(settings: Settings): Settings {
    const data = readDb();
    data.settings = settings;
    writeDb(data);
    return settings;
  },
};
