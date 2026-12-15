import { connection } from "next/server";
import { emptyClickCounts, isLinkId, links } from "@/lib/links";
import { getClicksCollection } from "@/lib/mongodb";

// 모든 링크의 현재 클릭 수를 한 번에 돌려준다.
export async function GET() {
  // 요청마다 DB에서 새로 읽도록 프리렌더를 막는다.
  await connection();

  try {
    const docs = await getClicksCollection()
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();

    const counts = emptyClickCounts();
    for (const doc of docs) {
      counts[doc._id] = doc.count;
    }
    return Response.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// body: { id: LinkId } — 해당 링크의 클릭 수를 1 늘리고 새 값을 돌려준다.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const id = (body as { id?: unknown } | null)?.id;
  if (!isLinkId(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const doc = await getClicksCollection().findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("클릭 수 저장 실패", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
