import re

# Let's create an ultra-refined SVG for the logo mark
# ViewBox: 0 0 40 40
# Colors:
# - Emerald Mint: #5CF2B0
# - Jade Emerald: #10B981
# - Deep Pine Teal: #064E3B / #0A2F27
# - White Light Spark: #FFFFFF / #F0FDF4

svg_mark = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none" className="w-full h-full">
  <defs>
    <!-- Gradient 1: Ascending Mint AI Vector (Left & Top) -->
    <linearGradient id="ais-grad-mint" x1="6" y1="34" x2="22" y2="6" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#34D399" />
      <stop offset="50%" stop-color="#5CF2B0" />
      <stop offset="100%" stop-color="#A7F3D0" />
    </linearGradient>

    <!-- Gradient 2: Software S-Curve Flow (Right & Loop) -->
    <linearGradient id="ais-grad-emerald" x1="14" y1="14" x2="34" y2="34" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#5CF2B0" />
      <stop offset="45%" stop-color="#10B981" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>

    <!-- Gradient 3: Deep Contrast Facet -->
    <linearGradient id="ais-grad-deep" x1="12" y1="20" x2="28" y2="32" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#047857" />
      <stop offset="100%" stop-color="#022C22" />
    </linearGradient>

    <!-- Ambient Subtle Core Bloom -->
    <radialGradient id="ais-glow" cx="20" cy="20" r="16" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#5CF2B0" stop-opacity="0.3" />
      <stop offset="60%" stop-color="#10B981" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#5CF2B0" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Ambient Glow -->
  <circle cx="20" cy="20" r="15" fill="url(#ais-glow)" />

  <!-- Outer Isometric AI Hex-Delta Shield (Minimalist Frame) -->
  <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" 
           stroke="rgba(92, 242, 176, 0.2)" stroke-width="1" stroke-linejoin="round" fill="none" />

  <!-- Vector 1: The Ascending Intelligence Blade ('A' Apex Pillar) -->
  <path d="M20 7.5 L31.5 28 L26.5 28 L20 16 L13.5 28 L8.5 28 Z" 
        fill="url(#ais-grad-mint)" />

  <!-- Vector 2: The Continuous S-Ribbon (Software & Scalability Wave) -->
  <path d="M12 21 C12 16.5 15.5 13.5 20.5 13.5 C24.5 13.5 28 15.5 29.5 18 L25.5 20.5 C24.5 19 22.8 18 20.5 18 C17.8 18 16 19.2 16 21 C16 22.8 17.5 23.8 21.5 24.8 C26.2 26 29.5 28 29.5 31.8 C29.5 35.8 25.8 38.5 20.5 38.5 C15.5 38.5 12 35.8 10.5 32.5 L14.8 30 C15.8 32.2 18 33.8 20.5 33.8 C23.2 33.8 25 32.5 25 30.8 C25 29 23.2 28 19 26.8 C14.5 25.5 12 23.8 12 21 Z" 
        fill="url(#ais-grad-emerald)" opacity="0.96" />

  <!-- Vector 3: Micro Neural Nexus Spark at Core -->
  <circle cx="20" cy="18" r="2.2" fill="#FFFFFF" />
  <circle cx="20" cy="18" r="3.8" stroke="#5CF2B0" stroke-width="0.8" fill="none" opacity="0.9" />
  
  <!-- Modern Vertex Accent Point -->
  <circle cx="20" cy="7.5" r="1.2" fill="#FFFFFF" />
</svg>"""

with open('public/images/ai-softech-mark.svg', 'w') as f:
    f.write(svg_mark)

print("Saved public/images/ai-softech-mark.svg")
