with open("src/components/HeroSplineVisual.tsx", "r", newline="") as f:
    lines = f.read().splitlines()
backtick = chr(96)
for i, line in enumerate(lines):
    if "ranslate" in line:
        lines[i] = "            transform: " + backtick + "translate(${ -mousePos.x }px, ${ -mousePos.y }px) scale(1.02)" + backtick + ","
with open("src/components/HeroSplineVisual.tsx", "w", newline="") as f:
    f.write("\n".join(lines))
print("Fixed:", lines[i])
