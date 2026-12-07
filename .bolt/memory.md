# Project memory

## Product intent & audience

- Personal portfolio for a CSE graduate; audiences: recruiters, hiring managers, technical collaborators.
- Content pillars: projects, resume download, SONY SSUP Research Intern experience (agentic workflow with ontology graphs for a Greenhouse system; SLM optimization/fine-tuning for SONY's Spresense board; ontology authored in Protégé).
- Authoritative global design/tooling instructions live in `.bolt/prompt` (JSX, Tailwind, lucide-react, `@/` alias); refer there, don't restate.

## Brand personality & voice

- **User strongly dislikes overconfident, self-aggrandizing, or "cringe" copy.** Avoid taglines like "curiosity is a technical advantage" or claims about working "at the intersection of X, Y, Z."
- Voice must be factual, restrained, editorial — state what was built and what it does, no abstract positioning statements or grandiose framing.
- Professional tone modeled on established engineering portfolio sites: name/role first, selected work early, concise case-study context, visible proof, one clear contact path.

## Visual design & UX direction

- Vite + React with Tailwind classes; lucide-react icons only.
- **Redesigned to a quiet, professional editorial style**: no large illustrations, animated network maps, or heavy visual effects; the earlier Three.js-inspired animated SVG centerpiece was removed after user feedback that it felt unprofessional and "too much."
- Layout: name and role lead, scannable project list, clear experience section, minimal decoration, straightforward contact path.
- Keep visual hierarchy understated; prefer whitespace and typography over decorative graphics.

## Decisions, constraints & rationale

- Removed the animated system-map/graph visuals and rewritten self-promotional copy per explicit user feedback; the site now favors restraint over "intelligent systems" theatrics.
- Kept stack lean per `.bolt/prompt` (no extra UI/icon packages; lucide-react only); no three.js dependency.
- Build, type-check, and lint pass cleanly.
- Resume and GitHub are content sources; GitHub project data assumed available via linked repo.

## Open questions & assumptions

- No in-browser visual pass done yet — visual QA and real-device responsiveness unverified.
- Exact resume content/links, GitHub username/repo URLs, and contact details not yet confirmed; placeholders may need replacing.
- Whether GitHub projects should be fetched live via API vs. hardcoded at build time.