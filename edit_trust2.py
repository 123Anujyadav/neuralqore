with open("src/components/Trust.tsx", "r", newline="") as f:
    content = f.read()
old_useEffect = "  useLayoutEffect(() => {"
new_useEffect = "  // Mobile detection\n  useEffect(() => {\n    const check = () => setIsMobile(window.innerWidth < 768 || window.matchMedia(\"(max-width: 767px)\").matches);\n    check();\n    window.addEventListener(\"resize\", check);\n    return () => window.removeEventListener(\"resize\", check);\n  }, []);\n\n  useLayoutEffect(() => {"
content = content.replace(old_useEffect, new_useEffect)
# Modify JSX for mobile: wrap sticky in conditional, and add vertical grid fallback
# Find the sticky div start and insert conditional
old_jsx = "      {/* Sticky horizontal journey */}\n      <div ref={stickyRef} className=\"sticky top-0 h-screen overflow-hidden z-20 bg-[#06060a]/80 backdrop-blur-sm\">"
new_jsx = "      {isMobile ? (\n        <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-6 md:px-10 py-10\">\n          {capabilities.map((item) => (\n            <a\n              key={item.label}\n              href=\"#services\"\n              className=\"cap-card group relative overflow-hidden bg-[rgba(10,24,23,0.35)] backdrop-blur-[6px] p-8 md:p-10 border border-[rgba(92,242,176,0.06)] hover:border-[rgba(92,242,176,0.2)] hover:bg-[rgba(10,24,23,0.55)] transition-all duration-500 w-full\"\n            >\n              <div className=\"absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(92,242,176,0.06)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500\" />\n              <div className=\"absolute inset-0 bg-gradient-to-br from-[#1E8C68]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none\" />\n              <div className=\"relative z-10\">\n                <div className=\"w-11 h-11 rounded-full border border-[rgba(92,242,176,0.12)] bg-[rgba(10,24,23,0.6)] flex items-center justify-center mb-6 group-hover:border-[rgba(92,242,176,0.3)] group-hover:shadow-[0_0_12px_rgba(30,140,104,0.15)] transition-all duration-300\">\n                  <item.icon className=\"w-[18px] h-[18px] text-[#5CF2B0]/70 group-hover:text-[#5CF2B0] transition-colors duration-300\" />\n                </div>\n                <h3 className=\"text-[16px] md:text-[18px] font-medium text-[#DCE9E2] mb-3 tracking-tight\">{item.label}</h3>\n                <p className=\"text-[13px] md:text-[14px] text-[#7A9A91] leading-relaxed\">{item.desc}</p>\n              </div>\n              <div className=\"absolute bottom-5 right-5 w-1.5 h-1.5 rounded-full bg-[#1E8C68]/20 group-hover:bg-[#1E8C68]/40 group-hover:scale-125 transition-all duration-300\" />\n            </a>\n          ))}\n        </div>\n      ) : (\n        <div>\n          {/* Sticky horizontal journey */}\n          <div ref={stickyRef} className=\"sticky top-0 h-screen overflow-hidden z-20 bg-[#06060a]/80 backdrop-blur-sm\">"
content = content.replace(old_jsx, new_jsx)
# Also need to close the conditional div and remove spacer for mobile? Let's adjust spacer and closing tags.
# The spacer div should be inside the else block or conditional. For simplicity, keep spacer always but set height to 0 if mobile.
old_spacer_start = "      {/* Spacer for scroll distance */}\n      <div ref={spacerRef} />"
new_spacer_start = "      {isMobile ? null : (\n        <div ref={spacerRef} />\n      )}"
content = content.replace(old_spacer_start, new_spacer_start)
# Fix the closing tags for sticky journey: currently the sticky div closes after the spacer conditional? Let's inspect the end of JSX.
# The original JSX has: sticky div closes before spacer. We inserted `isMobile ? (...) : (<div> sticky ... </div>)`. But we also inserted the sticky opening inside the else. We need to close the else block properly.
# Let's find the closing `</div>` for sticky and add the else close.
# Actually, the original structure: sticky div contains the track. After sticky div, spacer div.
# Our replacement: if mobile -> vertical grid; else -> `<div>` + sticky content + `</div>`? Wait, we inserted `isMobile ? (...) : (<div> sticky ...`. But we didn't add the closing `</div>` for the else wrapper. Let's just remove the wrapper and instead conditionally render the sticky div directly.
# Better approach: revert and do it properly.
with open("src/components/Trust.tsx", "w", newline="") as f:
    f.write(content)
print("Modified JSX")
