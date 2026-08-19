with open("src/components/Trust.tsx", "r", newline="") as f:
    lines = f.read().splitlines()
for i, line in enumerate(lines):
    if "const [spacerHeight, setSpacerHeight] = useState(0);" in line:
        lines.insert(i+1, "  const [isMobile, setIsMobile] = useState(false);")
        break
with open("src/components/Trust.tsx", "w", newline="") as f:
    f.write("\n".join(lines))
print("Inserted isMobile")
