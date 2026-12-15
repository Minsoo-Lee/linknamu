"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { emptyClickCounts, links, type ClickCounts, type LinkId } from "@/lib/links";

export default function LinkList() {
  // 서버 값을 받기 전에는 모두 0회로 보여 준다.
  const [counts, setCounts] = useState<ClickCounts>(emptyClickCounts);

  useEffect(() => {
    let ignore = false;
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { counts: ClickCounts }) => {
        if (!ignore) setCounts(data.counts);
      })
      .catch((error) => console.error("클릭 수 조회 실패", error));
    return () => {
      ignore = true;
    };
  }, []);

  function handleClick(id: LinkId) {
    // 화면에는 바로 +1을 보여 주고, 서버 응답이 오면 실제 값으로 맞춘다.
    setCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }));

    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { count: number }) => {
        setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id], data.count) }));
      })
      .catch((error) => {
        console.error("클릭 수 저장 실패", error);
        setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] - 1, 0) }));
      });
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} count={counts[link.id]} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
