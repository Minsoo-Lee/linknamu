import { MongoClient, type Collection } from "mongodb";
import type { LinkId } from "@/lib/links";

type ClickDoc = { _id: LinkId; count: number };

const DB_NAME = "linknamu";

// 개발 서버의 hot reload 때마다 연결이 새로 쌓이지 않도록 전역에 한 번만 만들어 둔다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

function getClient(): MongoClient {
  if (!globalForMongo._mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    }
    globalForMongo._mongoClient = new MongoClient(uri);
  }
  return globalForMongo._mongoClient;
}

export function getClicksCollection(): Collection<ClickDoc> {
  return getClient().db(DB_NAME).collection<ClickDoc>("clicks");
}
