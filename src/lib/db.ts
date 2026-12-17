import { MongoClient } from 'mongodb';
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
  demoCheckout?: boolean;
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
    email: "contact@foodsupplylog.invalid",
    phone: "12345678",
  },
};

type StoredDatabase = {_id: string; version: number; data: DatabaseSchema};
const revisions = new WeakMap<DatabaseSchema, number>();
let mongo: Promise<MongoClient> | undefined;

async function records() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is required.');
  mongo ??= new MongoClient(uri).connect().catch(error => { mongo = undefined; throw error; });
  return (await mongo).db().collection<StoredDatabase>('application_state');
}

function cleanData(data: DatabaseSchema): DatabaseSchema {
  const cleaned = JSON.parse(JSON.stringify(data, (key, value) =>
    /^(cardDetails|cardInfo|cardCredentials|cardNumber|cardholder|cardholderName|nameOnCard|cardExpiry|cardCvc|cvv|cvc)$/i.test(key) ? undefined : value,
  )) as DatabaseSchema;
  const fields = cleaned.settings as unknown as Record<string, unknown>;
  if (fields) {
    for (const key of Object.keys(fields)) {
      if (key.toLowerCase().endsWith('email')) fields[key] = "contact@foodsupplylog.invalid";
      if (key.toLowerCase().includes('phone')) fields[key] = '12345678';
      if (key === 'companyName') fields[key] = "foodsupplylog.com";
    }
  }
  return cleaned;
}

async function firstState(): Promise<DatabaseSchema> {
  const defaults: DatabaseSchema = defaultDb;
  try {
    const source = await fs.promises.readFile(DB_FILE, 'utf8');
    const restored = JSON.parse(source) as Partial<DatabaseSchema>;
    return cleanData({...defaults, ...restored});
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return cleanData(defaults);
  }
}

export async function readDb(): Promise<DatabaseSchema> {
  const collection = await records();
  let current = await collection.findOne({_id: 'site'});
  if (!current) {
    const data = await firstState();
    await collection.updateOne({_id: 'site'}, {$setOnInsert: {version: 0, data}}, {upsert: true});
    current = await collection.findOne({_id: 'site'});
  }
  if (!current) throw new Error('Database initialization failed.');
  const data = cleanData(current.data);
  revisions.set(data, current.version);
  return data;
}

export async function writeDb(data: DatabaseSchema): Promise<void> {
  const version = revisions.get(data);
  if (version === undefined) throw new Error('A fresh database snapshot is required.');
  const saved = await (await records()).updateOne({_id: 'site', version}, {$set: {data: cleanData(data)}, $inc: {version: 1}});
  if (!saved.matchedCount) throw new Error('The account data changed. Retry the request.');
  revisions.set(data, version + 1);
}
export const db = {
  async getUsers(): Promise<User[]> {
    return (await readDb()).users;
  },

  async getUserByEmail(email: string): Promise<User | undefined> {
    return (await readDb()).users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  async saveUser(user: User): Promise<User> {
    const data = (await readDb());
    const existingIndex = data.users.findIndex(
      (u) => u.email.toLowerCase() === user.email.toLowerCase()
    );

    if (existingIndex >= 0) {
      if (data.users[existingIndex].id !== user.id) throw new Error("This email already exists.");
      data.users[existingIndex] = user;
    } else {
      data.users.push(user);
    }

    (await writeDb(data));
    return user;
  },

  async deleteUserByEmail(email: string): Promise<boolean> {
    const data = (await readDb());
    const initialLength = data.users.length;
    data.users = data.users.filter(
      (u) => u.email.toLowerCase() !== email.toLowerCase()
    );
    (await writeDb(data));
    return data.users.length < initialLength;
  },

  async getSettings(): Promise<Settings> {
    return (await readDb()).settings;
  },

  async saveSettings(settings: Settings): Promise<Settings> {
    const data = (await readDb());
    data.settings = settings;
    (await writeDb(data));
    return settings;
  },
};
