with open("src/components/HeroSplineVisual.tsx", "r", newline="") as f:
    lines = f.read().splitlines()
lines[120] = "            transform: `translate(${ -mousePos.x }px, ${ -mousePos.y }px) scale(1.02)`,"
with open("src/components/HeroSplineVisual.tsx", "w", newline="") as f:
    f.write("\\n".join(lines))
print("Fixed:", lines[120])
