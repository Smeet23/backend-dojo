import type { Metadata } from "next";
import { Today } from "./Today";

export const metadata: Metadata = { title: "Today · Grokstack" };

export default function TodayPage() {
  return <Today />;
}
