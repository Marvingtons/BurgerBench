type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Dark sections flip the text colours. */
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h2" | "h3";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow && (
        <p
          className={`font-utility text-eyebrow uppercase ${
            dark ? "text-sesame" : "text-relish"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={`mt-3 text-title ${dark ? "text-butcher" : "text-char"}`}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={`mt-4 text-lg leading-relaxed text-pretty ${
            dark ? "text-butcher/75" : "text-griddle"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
