import Badge from "../ui/Badge";

interface SpotsBadgeProps {
  spotsLeft: number;
}

export default function SpotsBadge({ spotsLeft }: SpotsBadgeProps) {
  if (spotsLeft === 0) return <Badge tone="danger">Full</Badge>;
  if (spotsLeft <= 3) return <Badge tone="warning">{spotsLeft} left</Badge>;
  return <Badge tone="success">{spotsLeft} places</Badge>;
}