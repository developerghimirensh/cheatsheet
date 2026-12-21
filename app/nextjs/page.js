import Sheet from "../Sheet";
import { load } from "../load";

export default function Page() {
  return <Sheet title="Next.js 16 cheatsheet" theme="nextjs" topics={load("nextjs")} />;
}
