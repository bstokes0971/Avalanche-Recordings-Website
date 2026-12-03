import { AlbumCard } from "@/app/components/AlbumCard";
import { releases } from "@/data/releases";

export function HomePage() {
  return (
    <main className="bg-neutral-800 px-6 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="album-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {releases.map((release) => (
            <AlbumCard key={release.id} release={release} />
          ))}
        </div>
      </div>
    </main>
  );
}
