import LazyVideo from "@/components/move-lab/LazyVideo";

/* Silent looping training video. It only loads once it's near the screen.
   `small` means there's a lighter `-sm` copy for phones. */
export default function Clip({
  name,
  focus,
  small = false,
}: {
  name: string;
  focus: string;
  small?: boolean;
}) {
  return (
    <LazyVideo
      file={`/videos/${name}`}
      phoneFile={small ? `/videos/${name}-sm` : undefined}
      still={`/videos/${name}${small ? "-sm" : ""}.jpg`}
      focus={focus}
    />
  );
}
