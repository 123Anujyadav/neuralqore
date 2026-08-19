"use client";

export default function AbstractVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background glow blobs only - no diagram */}
      <div className="absolute top-[20%] left-[15%] w-[300px] h-[300px] rounded-full bg-[#1E8C68]/[0.06] blur-[120px]" />
      <div className="absolute bottom-[10%] right-[10%] w-[250px] h-[250px] rounded-full bg-[#5CF2B0]/[0.04] blur-[100px]" />
    </div>
  );
}
