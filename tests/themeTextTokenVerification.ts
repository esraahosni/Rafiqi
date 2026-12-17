/**
 * Theme text token guard.
 *
 * Theme-aware screens used to pick their text colour from a `isDarkMode` flag
 * while their surface came from the `html.dark` CSS layer. When the two
 * disagreed, dark-mode text landed on a light surface (white headings on the
 * dashboard, white language labels on a white header bar).
 *
 * Text colour must come from the semantic tokens (`text-main`, `text-sub`,
 * `text-faint`), which read the same source of truth as the surface. The only
 * allowed exceptions are white text sitting on a filled brand or gradient
 * surface, and `dark:` variants, which cannot leak into the light theme.
 */
import fs from 'fs';

let failed = 0;
let passed = 0;

function check(label: string, ok: boolean) {
  if (ok) { passed++; console.log(`✓ PASS: ${label}`); }
  else { failed++; console.error(`✗ FAIL: ${label}`); }
}

// Every screen that renders inside the theme shell, plus the reference page: it
// was excluded as "do not touch", and that is exactly how a white-on-white tab bar
// shipped. Reference means do not redesign it, not do not test it.
const THEMED_FILES = [
  'src/components/HomeDashboard.tsx',
  'src/components/GlobalHeader.tsx',
  'src/components/SectionToolBar.tsx',
  'src/components/AudioDocumentIntelligenceView.tsx',
  'src/components/DisabilityModeView.tsx',
  'src/components/Sidebar.tsx',
];

// A hard-coded text colour is allowed only when the same element carries its own
// filled surface, or when the class is scoped to the dark theme.
const FILLED = ['bg-[#1769AA]', 'bg-[#112C4F]', 'bg-[#17355C]', 'bg-[#0D4778]', 'bg-rafiqi-primary', 'surface-card', 'surface-control', 'surface-page', 'surface-raised', 'bg-gradient', 'hover:bg-',
  // Named filled surfaces: white on a saturated fill is the intended pairing.
  'bg-emerald', 'bg-rose', 'bg-sky', 'bg-blue', 'bg-red', 'bg-green', 'bg-amber',
  'bg-indigo', 'bg-violet', 'bg-teal', 'bg-slate-8', 'bg-slate-9'];
const HARD_CODED = ['text-white', 'text-[#F8FAFC]'];

for (const file of THEMED_FILES) {
  const source = fs.readFileSync(file, 'utf8');
  const offenders: string[] = [];
  source.split('\n').forEach((line, i) => {
    for (const cls of HARD_CODED) {
      if (!line.includes(cls)) continue;
      // `dark:text-white` only paints in the dark theme.
      if (line.includes(`dark:${cls}`) && !line.includes(` ${cls}`)) continue;
      if (line.includes(`dark:${cls}`)) continue;
      if (FILLED.some((f) => line.includes(f))) continue;
      offenders.push(`${file}:${i + 1} ${cls}`);
    }
  });
  check(`${file} takes its text colour from the theme tokens`, offenders.length === 0);
  for (const o of offenders) console.log(`  -> ${o}`);
}

// The tokens themselves must exist for both themes, otherwise the utility class
// silently falls back to the light value on a dark surface.
const css = fs.readFileSync('src/index.css', 'utf8');
check('light theme defines the text token ramp', /:root:not\(\.dark\)\s*\{[^}]*--color-text-main/.test(css));
check('dark theme defines the text token ramp', /\.dark\s*\{[^}]*--color-text-main/.test(css));
check('the text utilities read the tokens', /\.text-main\s*\{\s*color:\s*var\(--color-text-main/.test(css));

if (failed) {
  console.log(`\n${failed} failed, ${passed} passed`);
  process.exit(1);
}
console.log(`\nTheme text tokens: ${passed} passed, 0 failed`);
