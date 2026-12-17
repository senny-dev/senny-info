/** ガラス効果が映えるよう、背景に淡いカラーの光を漂わせる */
export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-40 h-[560px] w-[560px] rounded-full bg-[#8ab4f8]/50 blur-[100px]" />
      <div className="absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#9fe0b4]/45 blur-[110px]" />
      <div className="absolute -bottom-40 left-1/3 h-[460px] w-[460px] rounded-full bg-[#ffe08a]/45 blur-[110px]" />
    </div>
  );
}
