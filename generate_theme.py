import json

light = {
    "on-error-container": "#68001f",
    "surface-bright": "#f7f9fc",
    "on-tertiary": "#e5fff2",
    "background": "#f7f9fc",
    "on-error": "#fff7f7",
    "surface-tint": "#365caa",
    "error-dim": "#770326",
    "secondary": "#6950a6",
    "secondary-container": "#e9ddff",
    "primary-dim": "#28509d",
    "on-tertiary-fixed": "#004534",
    "primary-container": "#a7c0ff",
    "primary-fixed": "#a7c0ff",
    "error-container": "#f76a80",
    "tertiary": "#006c54",
    "surface-container-high": "#e3e9ee",
    "tertiary-dim": "#005f49",
    "secondary-fixed": "#e9ddff",
    "inverse-primary": "#86aafd",
    "on-primary-fixed-variant": "#15428e",
    "on-secondary-fixed": "#482e84",
    "tertiary-fixed-dim": "#6ce4bd",
    "outline-variant": "#acb3b8",
    "surface-container-lowest": "#ffffff",
    "tertiary-container": "#7bf2cb",
    "secondary-dim": "#5c4399",
    "surface-container": "#eaeef3",
    "on-primary-fixed": "#00255d",
    "error": "#ac3149",
    "inverse-on-surface": "#9a9da0",
    "on-surface": "#2d3338",
    "tertiary-fixed": "#7bf2cb",
    "on-background": "#2d3338",
    "on-secondary-fixed-variant": "#654ca2",
    "on-secondary-container": "#5b4297",
    "surface-container-highest": "#dde3e9",
    "on-surface-variant": "#596065",
    "inverse-surface": "#0b0f11",
    "surface-dim": "#d3dbe1",
    "surface": "#f7f9fc",
    "primary-fixed-dim": "#92b2ff",
    "primary": "#365caa",
    "secondary-fixed-dim": "#ddcdff",
    "on-primary": "#f9f8ff",
    "surface-container-low": "#f1f4f7",
    "on-tertiary-container": "#005a45",
    "on-secondary": "#fdf7ff",
    "on-primary-container": "#023885",
    "on-tertiary-fixed-variant": "#00644d",
    "surface-variant": "#dde3e9",
    "outline": "#757c81"
}

dark = {
    "secondary": "#b4cad6",
    "surface-container-lowest": "#0b0f12",
    "on-primary-fixed-variant": "#00429c",
    "inverse-primary": "#2b5bb5",
    "tertiary-fixed": "#9cf0ff",
    "surface-variant": "#31353a",
    "surface-container-low": "#181c20",
    "on-secondary-fixed-variant": "#354a53",
    "on-error-container": "#ffdad6",
    "inverse-on-surface": "#2d3135",
    "surface-dim": "#101418",
    "surface-container": "#1c2024",
    "outline": "#8d909d",
    "on-tertiary-fixed": "#001f24",
    "outline-variant": "#434652",
    "surface-container-highest": "#31353a",
    "secondary-fixed": "#cfe6f2",
    "tertiary": "#00daf3",
    "on-tertiary": "#00363d",
    "on-surface-variant": "#c3c6d4",
    "on-secondary-fixed": "#071e27",
    "error": "#ffb4ab",
    "secondary-fixed-dim": "#b4cad6",
    "on-primary-container": "#a1bbff",
    "on-secondary": "#1e333c",
    "inverse-surface": "#e0e3e8",
    "on-secondary-container": "#a6bcc7",
    "error-container": "#93000a",
    "tertiary-container": "#00545e",
    "on-background": "#e0e3e8",
    "surface-bright": "#363a3e",
    "surface": "#101418",
    "on-tertiary-fixed-variant": "#004f58",
    "surface-container-high": "#262a2f",
    "surface-tint": "#b0c6ff",
    "primary-container": "#0d47a1",
    "on-tertiary-container": "#00cfe7",
    "tertiary-fixed-dim": "#00daf3",
    "primary-fixed-dim": "#b0c6ff",
    "on-surface": "#e0e3e8",
    "secondary-container": "#374c56",
    "primary": "#b0c6ff",
    "background": "#101418",
    "primary-fixed": "#d9e2ff",
    "on-error": "#690005",
    "on-primary-fixed": "#001945",
    "on-primary": "#002d6f"
}

all_keys = sorted(list(set(list(light.keys()) + list(dark.keys()))))

css = "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n@layer base {\n  :root {\n"
for k in all_keys:
    val = light.get(k, dark.get(k)) # Fallback to dark if light missing
    css += f"    --color-{k}: {val};\n"
css += "  }\n\n  .dark {\n"
for k in all_keys:
    val = dark.get(k, light.get(k)) # Fallback to light if dark missing
    css += f"    --color-{k}: {val};\n"
css += "  }\n}\n"
css += """
body {
  font-family: 'Inter', sans-serif;
  background-color: var(--color-background);
  color: var(--color-on-background);
}

.font-headline, h1, h2, h3, h4, h5, h6 {
  font-family: 'Space Grotesk', 'Lexend', sans-serif;
}
"""

with open('src/index.css', 'w') as f:
    f.write(css)

tw_config = """/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
"""
for k in all_keys:
    tw_config += f"        '{k}': 'var(--color-{k})',\n"
tw_config += """      },
      fontFamily: {
        headline: ['Space Grotesk', 'Lexend', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
"""

with open('tailwind.config.js', 'w') as f:
    f.write(tw_config)
