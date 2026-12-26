import Link from "next/link";

/** The yellow strip at the top of every page that gives Doomsday away. */
export function SpoilerNote({ children }: { children?: React.ReactNode }) {
  return (
    <div className="spoiler-note">
      <div className="wrap">
        {children ?? (
          <>
            <b>Spoilers ahead.</b> This page gives away Avengers: Doomsday. Not seen it yet?{" "}
            <Link href="/guide/story">Start with the story so far</Link>.
          </>
        )}
      </div>
    </div>
  );
}
