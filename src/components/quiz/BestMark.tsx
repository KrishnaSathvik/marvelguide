"use client";

import { useEffect, useState } from "react";
import { readBest } from "@/lib/quiz/progress";

export function BestMark({ id }: { id: string }) {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    const best = readBest(id);
    setLabel(best ? `Best ${best.correct}/${best.total}` : null);
  }, [id]);
  if (!label) return null;
  return <small className="d">{label}</small>;
}
