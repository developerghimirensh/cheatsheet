import Sheet from "../Sheet";
import { load } from "../load";
export default function Page() {
  return <Sheet title="Django 6.1 cheatsheet" cards={load("django")} />;
}
