import { WallCalendar } from "@/components/WallCalendar/WallCalendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 p-4 md:p-8 flex items-center justify-center">
      <WallCalendar />
    </main>
  );
}
