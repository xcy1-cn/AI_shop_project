import "./baseSkeleton.scss";

type Props = {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  className?: string;
};

export default function BaseSkeleton({
  width = "100%",
  height = 16,
  radius = 8,
  className = "",
}: Props) {
  return (
    <div
      className={`base-skeleton ${className}`}
      style={{
        width,
        height,
        borderRadius: radius,
      }}
    />
  );
}
