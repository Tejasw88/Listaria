import { MongoClient, Db } from 'mongodb';

if (!process.env.MONGODB_URI) {
  throw new Error('Please add your MongoDB URI to .env.local');
}

const uri = process.env.MONGODB_URI;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  let globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
  };

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options);
    globalWithMongo._mongoClientPromise = client.connect();
  }
  clientPromise = globalWithMongo._mongoClientPromise;
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;

// Database collections
export const getDb = async (): Promise<Db> => {
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB_NAME || 'listaria');
};

// Collection helpers
export const getCollection = async (collectionName: string) => {
  const db = await getDb();
  return db.collection(collectionName);
};

// User collection
export const getUsersCollection = async () => {
  return getCollection('users');
};

// Products collection
export const getProductsCollection = async () => {
  return getCollection('products');
};

// Orders collection
export const getOrdersCollection = async () => {
  return getCollection('orders');
};

// Categories collection
export const getCategoriesCollection = async () => {
  return getCollection('categories');
};

// Messages collection
export const getMessagesCollection = async () => {
  return getCollection('messages');
};

// Analytics collection
export const getAnalyticsCollection = async () => {
  return getCollection('analytics');
};
