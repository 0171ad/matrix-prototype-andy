import Image from "next/image";

/**
 * The matrix wordmark, in the three pieces the site ships it in: "matr", the
 * boxed mark, and the "x".
 *
 * `collapsed` reduces it to the mark alone — `.mask` clips "matr" away and the
 * x slides under it. `display` is the oversized footer setting, where the three
 * pieces are sized as fractions of the row rather than in rem.
 *
 * See the wordmark rules in interactions.css.
 */
export default function Wordmark({
  className,
  collapsed = false,
  display = false,
  decorative = false,
}: {
  className?: string;
  collapsed?: boolean;
  display?: boolean;
  decorative?: boolean;
}) {
  const classes = [
    "logo",
    display ? "logo--display" : "",
    collapsed ? "is--collapsed" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  // A decorative repeat of the mark shouldn't be announced a second time.
  const label = decorative
    ? { "aria-hidden": true as const }
    : { role: "img", "aria-label": "Matrix" };

  return (
    <div className={classes} {...label}>
      <div className="mask">
        <Image
          src="/wordmark-matr.svg"
          alt=""
          width={91}
          height={40}
          className="logo-left"
          priority={!display}
        />
      </div>
      <div className="logo-middle-right">
        <Image
          src="/wordmark-mark.svg"
          alt=""
          width={24}
          height={40}
          className="logo-middle"
          priority={!display}
        />
        <Image
          src="/wordmark-x.svg"
          alt=""
          width={24}
          height={40}
          className="logo-right"
          priority={!display}
        />
      </div>
    </div>
  );
}
