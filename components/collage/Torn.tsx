export function Torn({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={flip ? "torn torn--flip" : "torn"}
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M0 30c40-14 78 10 130 2s92-24 148-8 96 22 156 6 100-20 158-4 108 18 168 4 96-22 160-6 112 16 170 2 100-16 150-2 90 14 140 4c28-6 50-8 60-6v28H0Z"
      />
    </svg>
  );
}
