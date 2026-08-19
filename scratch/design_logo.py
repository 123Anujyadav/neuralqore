import os
import math

# We will create 3 distinct world-class modern logo designs for "AI Softech Solutions"
# All tailored specifically for dark background (#06060a / #0a1817) with emerald/mint (#5CF2B0 / #10B981 / #047857)

# DESIGN 1: "The Neural Nexus / Isometric A-S Delta"
# A hyper-clean geometric symbol combining an ascending 'A' vector, an interlocking 'S' data stream, and a central neural node.
svg_design_1 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none">
  <defs>
    <linearGradient id="mint-grad-1" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7EF8C4" />
      <stop offset="50%" stop-color="#5CF2B0" />
      <stop offset="100%" stop-color="#10B981" />
    </linearGradient>
    <linearGradient id="emerald-grad-1" x1="44" y1="0" x2="0" y2="44" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#34D399" />
      <stop offset="50%" stop-color="#059669" />
      <stop offset="100%" stop-color="#064E3B" />
    </linearGradient>
    <linearGradient id="facet-grad-1" x1="22" y1="4" x2="22" y2="40" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#A7F3D0" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#047857" stop-opacity="0.3" />
    </linearGradient>
    <radialGradient id="glow-core-1" cx="22" cy="22" r="18" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#5CF2B0" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#5CF2B0" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Ambient Glow -->
  <circle cx="22" cy="22" r="18" fill="url(#glow-core-1)" />

  <!-- Outer Precision Hexagonal Frame (Subtle) -->
  <polygon points="22,4 37.5,13 37.5,31 22,40 6.5,31 6.5,13" 
           stroke="#5CF2B0" stroke-width="1.2" stroke-opacity="0.22" stroke-linejoin="round" fill="none" />

  <!-- Left Facet: Ascending 'A' Beam -->
  <path d="M22 6 L36 30 L30 30 L22 16 L14 30 L8 30 Z" 
        fill="url(#mint-grad-1)" />

  <!-- Dynamic 'S' Software Cross-Ribbon (Interlocking through Apex) -->
  <path d="M14 24 C14 18 20 14 26 14 C31 14 35 17 35 21 C35 26 30 28 24 29 C18 30 13 32 13 37 C13 39 15 40 18 40 L30 40 L28 36 L18 36 C16.5 36 16 35.5 16 34.5 C16 32 20 31 26 30 C33 28.5 38 25.5 38 20 C38 13.5 31.5 10 24 10 C18 10 12 13.5 10 18 Z" 
        fill="url(#emerald-grad-1)" opacity="0.95" />

  <!-- Intelligent Core Node / Nexus Point -->
  <circle cx="22" cy="22" r="3" fill="#F0FDF4" />
  <circle cx="22" cy="22" r="5" stroke="#5CF2B0" stroke-width="1" fill="none" opacity="0.8" />
  <line x1="22" y1="19" x2="22" y2="8" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.9" />
</svg>"""

# DESIGN 2: "The Quantum Synthesizer / Architectural A-S Monogram"
# Minimalist, ultra-modern tech glyph (inspired by Linear / Stripe / Scale AI).
# Two intertwined continuous geometric vectors forming a seamless 'A' + 'S' with precision angles.
svg_design_2 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none">
  <defs>
    <linearGradient id="stream-1" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#5CF2B0" />
      <stop offset="45%" stop-color="#34D399" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>
    <linearGradient id="stream-2" x1="40" y1="8" x2="4" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7EF8C4" />
      <stop offset="60%" stop-color="#10B981" />
      <stop offset="100%" stop-color="#047857" />
    </linearGradient>
    <linearGradient id="accent-node" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#5CF2B0" />
    </linearGradient>
    <filter id="subtle-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Left Ascending Vector: A-Stem + Top Loop -->
  <path d="M7 36 L19.5 8 C20.3 6.2 22.7 6.2 23.5 8 L29 20 L23 20 L21.5 16.5 L14 33 L18 33 L19.5 29.5 L27 29.5 L28.5 33 L35 33 C36.5 33 37.5 34 37.5 35.5 C37.5 37 36.5 38 35 38 L11 38 C8.8 38 7 36.2 7 34 L7 36 Z" 
        fill="url(#stream-1)" />

  <!-- Interlocking S-Wave / Continuous Flow Ribbon -->
  <path d="M21 7 C27 7 34 10.5 34 17 C34 22.5 29.5 25 24 26.5 C17.5 28 14 30 14 33.5 C14 36.5 17 38.5 22 38.5 C26 38.5 30 36.5 32 34.5 L34.5 37.5 C31.5 40.5 26.5 42 21.5 42 C14.5 42 10 38.5 10 33 C10 27 15 24 21 22.5 C27.5 21 30 19 30 16.5 C30 14 27.5 11 22 11 C17.5 11 13.5 13.5 11.5 16 L8.5 12.5 C11.5 9 16.5 7 21 7 Z" 
        fill="url(#stream-2)" opacity="0.95" />

  <!-- Precision Intelligence Spark (Top Apex) -->
  <polygon points="21.5,4 23,8 26,9.5 23,11 21.5,15 20,11 17,9.5 20,8" fill="url(#accent-node)" filter="url(#subtle-glow)" />
</svg>"""

# DESIGN 3: "The Neural Monolith (Apex Architecture)"
# Pure, iconic enterprise mark. Three converging isometric pillars that form 'A' & 'S' with neural connectivity.
# Highly scalable, looks legendary as 16px favicon or massive billboard.
svg_design_3 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <linearGradient id="pillar-left" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5CF2B0" />
      <stop offset="100%" stop-color="#10B981" />
    </linearGradient>
    <linearGradient id="pillar-right" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#34D399" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>
    <linearGradient id="pillar-cross" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A7F3D0" />
      <stop offset="100%" stop-color="#5CF2B0" />
    </linearGradient>
    <linearGradient id="node-sheen" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#7EF8C4" />
    </linearGradient>
  </defs>

  <!-- Left Upward Beam (A-Ascent & Lower-S Loop) -->
  <path d="M12 40 L22 8 C22.6 6 25.4 6 26 8 L36 40 L29.5 40 L24 21.5 L18.5 40 Z" 
        fill="url(#pillar-left)" />

  <!-- Diagonal Intelligent Flow Wave (S-Dynamic Vector) -->
  <path d="M10 28 C10 20 18 16 26 16 C31.5 16 36 18.5 38 21.5 L33.5 25 C31.5 22.5 28.5 20.5 25 20.5 C19.5 20.5 15.5 23.5 15.5 27.5 C15.5 31.5 19.5 33.5 26 34.5 C33.5 35.5 38 38 38 43 C38 45.5 36.5 47.5 34 48 L28 48 C31 46 32.5 44 32.5 42 C32.5 39 29 38 23 37 C15 35.5 10 33 10 28 Z" 
        fill="url(#pillar-right)" opacity="0.9" />

  <!-- Dynamic Cross-Link Beam -->
  <path d="M16.5 30 L31.5 30 L30 25.5 L18 25.5 Z" 
        fill="url(#pillar-cross)" opacity="0.95" />

  <!-- Neural Vertex Node at Apex -->
  <circle cx="24" cy="11" r="2" fill="url(#node-sheen)" />
</svg>"""

# DESIGN 4: "The Precision Geometric Monogram (AS Hex-Matrix)"
# Clean, modern, hyper-precise icon with mathematical perfection.
svg_design_4 = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
  <defs>
    <linearGradient id="g-mint" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5CF2B0" />
      <stop offset="100%" stop-color="#10B981" />
    </linearGradient>
    <linearGradient id="g-teal" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#064E3B" />
      <stop offset="60%" stop-color="#059669" />
      <stop offset="100%" stop-color="#34D399" />
    </linearGradient>
    <linearGradient id="g-glow" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#5CF2B0" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#5CF2B0" stop-opacity="0" />
    </linearGradient>
  </defs>

  <!-- Ambient Backdrop -->
  <rect width="40" height="40" rx="10" fill="#0A1817" stroke="rgba(92,242,176,0.18)" stroke-width="1" />

  <!-- Precision 'A' + 'S' Poly-Vector Matrix -->
  <!-- Upper Apex 'A' Blade -->
  <path d="M20 7 L31 29 L25.5 29 L20 17.5 L14.5 29 L9 29 Z" 
        fill="url(#g-mint)" />

  <!-- Interlocking S-Curve Ribbon -->
  <path d="M12 21 C12 16.5 16 13.5 21 13.5 C24.5 13.5 27.5 15 29 17 L25.5 19.5 C24.5 18 23 17 21 17 C18.5 17 16 18.5 16 20.5 C16 22.5 18.5 23.5 22.5 24.5 C27 25.5 30 27.5 30 31 C30 34.5 26.5 37 21.5 37 C17.5 37 14 35 12 32.5 L15.5 30 C17 32 19 33 21.5 33 C24 33 26 31.8 26 30 C26 28 23.5 27 19.5 26 C15 25 12 23.5 12 21 Z" 
        fill="url(#g-teal)" />

  <!-- Central Intelligence Node -->
  <circle cx="20" cy="18" r="2" fill="#FFFFFF" />
  <circle cx="20" cy="18" r="3.5" stroke="#5CF2B0" stroke-width="0.75" fill="none" />
</svg>"""

os.makedirs('scratch', exist_ok=True)
with open('scratch/design_1.svg', 'w') as f:
    f.write(svg_design_1)
with open('scratch/design_2.svg', 'w') as f:
    f.write(svg_design_2)
with open('scratch/design_3.svg', 'w') as f:
    f.write(svg_design_3)
with open('scratch/design_4.svg', 'w') as f:
    f.write(svg_design_4)

print("Saved SVG designs to scratch/")
