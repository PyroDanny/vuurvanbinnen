# Vuur van Binnen – instructies voor Claude Code

@AGENTS.md

## Over dit project

- Website vuurvanbinnen.nl: Next.js 16 (App Router) + TypeScript, Tailwind v4 (`src/app/globals.css`), later Sanity. Hosting op Vercel, domein en mail bij Strato.
- Taal: Nederlands, in de code (namen van varianten, teksten) en in uitleg aan Danny.
- Pakketbeheer: pnpm. Controles: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.

## Werkwijze

- Backlog = GitHub Issues met codes VVB-xxx. Werk per story op een eigen branch, bijvoorbeeld `feature/VVB-024-basiscomponenten`.
- Nooit direct op `main` werken. Feature-branch → pull request naar `develop` → later `develop` → `main` (dat gaat live via Vercel).
- Commitberichten volgens conventional commits (`feat:`, `fix:`, `chore:`), met de VVB-code erin.
- UI-componenten in `src/components/ui/` volgen het patroon met `cva` + `cn()` en gebruiken de klassen uit globals.css. Demo op `/dev/ui`.
- Regeleindes: LF.

## Sessielog (belangrijk)

Danny houdt een proceslogboek bij in Claude (claude.ai). Dat leest de map `sessies/` uit deze repo. Daarom:

1. **Aan het eind van een sessie**, of als Danny zegt dat hij stopt, of als hij `/sessie-afsluiten` gebruikt: schrijf een samenvatting naar `sessies/JJJJ-MM-DD-onderwerp.md` (datum van vandaag; bestaat het bestand al, voeg dan `-2`, `-3` toe). Gebruik precies het sjabloon uit `.claude/commands/sessie-afsluiten.md`.
2. Bied het zelf aan als er in de sessie code is veranderd en Danny nog geen samenvatting heeft gevraagd.
3. Zet nooit wachtwoorden, API-sleutels, tokens of inhoud van `.env`-bestanden in een samenvatting.
4. De map `sessies/` staat in `.gitignore` en gaat niet naar GitHub.

Bij het afsluiten van een sessie kopieert een hook (`.claude/hooks/bewaar-transcript.mjs`) ook automatisch het volledige gesprek naar `sessies/transcripts/`.
