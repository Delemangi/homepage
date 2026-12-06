// Kode Mono gives every glyph the same advance, so the narrow "l" leaves a
// visible hole ("De lemangi") at display sizes. Pulling it in optically keeps
// the wordmark reading as one word, including while it scrambles.
const OPTICAL_OFFSETS: ReadonlyMap<string, string> = new Map([
  ['l', '-0.12em'],
]);

type Props = Readonly<{
  text: string;
}>;

export default function Wordmark({ text }: Props) {
  // The title and its scramble glyphs are plain ASCII, so code points are
  // enough here and no Intl.Segmenter support is needed.
  return Array.from(text, (segment, index) => {
    const offset = OPTICAL_OFFSETS.get(segment);

    return (
      <span
        // The text has a fixed length, so each position is a stable identity.
        key={`${index.toString()}-glyph`}
        style={offset ? { marginLeft: offset } : undefined}
      >
        {segment}
      </span>
    );
  });
}
