import { CURRICULA } from "@/lib/curriculum";
import LessonClient from "./LessonClient";

// Pre-render every lesson so the app also works as a static export
// (GitHub Pages), where dynamic routes can't be rendered on demand.
export function generateStaticParams() {
  return Object.values(CURRICULA).flatMap((curriculum) =>
    curriculum.units.flatMap((unit) => unit.lessons.map((l) => ({ id: l.id })))
  );
}

export default function LessonPage() {
  return <LessonClient />;
}
