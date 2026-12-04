// '사장님 확인' 도장 — 결과물은 사장님이 확인한 뒤에만 나간다는 뜻. 누르는 곳이 아니라 그림이다.
export default function OwnerCheck({ className = '' }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="사장님이 확인합니다"
      className={`relative inline-flex size-16 flex-none -rotate-[8deg] items-center justify-center rounded-full border-[1.5px] border-teal-700 bg-white/90 sm:size-[76px] ${className}`}
    >
      <span aria-hidden className="absolute inset-[3px] rounded-full border border-teal-700" />
      <span aria-hidden className="text-teal-700 relative text-[13px] font-extrabold leading-[1.25]">
        사장님
        <br />
        확인
      </span>
    </span>
  )
}
