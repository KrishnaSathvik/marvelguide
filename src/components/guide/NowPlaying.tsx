import Link from "next/link";

/** Pre-film pages stay pre-film. The movie lives on its own pages. */
export function NowPlaying() {
  return (
    <aside className="box now-playing rv">
      <h2>The movie is out</h2>
      <p>
        This page stops before the movie. The{" "}
        <Link href="/doomsday/explained">ending and credits</Link>, and{" "}
        <Link href="/doomsday/fates">where everyone ended up</Link>, are on their own pages.
      </p>
    </aside>
  );
}
