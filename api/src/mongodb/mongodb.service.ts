import { MongoClient, Document, Collection, ClientSession } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

let client: MongoClient | null = null;

export function getClient(): MongoClient {
    if (!client) {
        if (!uri || !dbName) {
            throw new Error("Service unavailable: database is not defined");
        }
        client = new MongoClient(uri, {
            serverSelectionTimeoutMS: 5_000, // gagal cepat → error terkontrol per-request
            maxPoolSize: 10,                 // satu pool dipakai bersama request konkuren
        });
    }
    return client;
}

export function db() {
    return getClient().db(dbName);
}

export function collection<S extends Document>(name: string): Collection<S> {
    return db().collection<S>(name);
}

export function startSession(): ClientSession {
    return getClient().startSession();
}