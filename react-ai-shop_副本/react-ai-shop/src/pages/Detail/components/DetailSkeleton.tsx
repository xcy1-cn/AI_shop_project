import BaseSkeleton from "@/components/Skeleton/BaseSkeleton";
import "../styles/DetailSkeleton.scss";

export default function DetailSkeleton() {
  return (
    <div className="detail-skeleton">
      <BaseSkeleton height={320} radius={0} />

      <div className="detail-skeleton__content">
        <BaseSkeleton width="72%" height={24} />
        <BaseSkeleton width="38%" height={30} />
        <BaseSkeleton width="92%" height={16} />
        <BaseSkeleton width="88%" height={16} />
        <BaseSkeleton width="60%" height={16} />

        <div className="detail-skeleton__block">
          <BaseSkeleton width="28%" height={18} />
          <BaseSkeleton width="100%" height={54} radius={12} />
        </div>

        <div className="detail-skeleton__block">
          <BaseSkeleton width="28%" height={18} />
          <BaseSkeleton width="100%" height={90} radius={12} />
        </div>

        <div className="detail-skeleton__block">
          <BaseSkeleton width="28%" height={18} />
          <BaseSkeleton width="100%" height={220} radius={12} />
        </div>
      </div>

      <div className="detail-skeleton__footer">
        <BaseSkeleton width={46} height={46} radius="50%" />
        <BaseSkeleton width={46} height={46} radius="50%" />
        <BaseSkeleton width="30%" height={42} radius={22} />
        <BaseSkeleton width="30%" height={42} radius={22} />
      </div>
    </div>
  );
}
