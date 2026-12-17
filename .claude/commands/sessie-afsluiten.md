---
description: Schrijf een samenvatting van deze sessie naar sessies/ voor het proceslogboek
---

Schrijf een samenvatting van deze sessie naar `sessies/<datum van vandaag>-<kort-onderwerp>.md` (formaat `JJJJ-MM-DD-onderwerp.md`; bestaat het al, voeg `-2` toe). Gebruik `git log`, `git status` en `git diff` om te controleren wat er echt is veranderd. Geen geheimen of inhoud van `.env`-bestanden.

Gebruik dit sjabloon:

```markdown
# Sessie <datum>, <onderwerp>

- **Tijd:** <begin–eind, ongeveer>
- **Branch:** <branch>
- **Story/stories:** <VVB-xxx>

## Wat we hebben gedaan

- <korte punten, in gewone taal>

## Gewijzigde bestanden

| Bestand            | Wat                 |
| ------------------ | ------------------- |
| `pad/naar/bestand` | <wat er veranderde> |

## Belangrijkste code

<1 tot 3 korte, kenmerkende codefragmenten met het bestandspad erboven>

## Commits

- `<hash>` <bericht> (of: "nog niet gecommit")

## Beslissingen en waarom

- <keuze> – <reden>

## Problemen en oplossingen

- <foutmelding of probleem> → <hoe opgelost>

## Wat Danny heeft geleerd of gevraagd

- <vragen die hij stelde, uitleg die hij kreeg>

## Nog open / volgende stap

- [ ] <taak>
```

$ARGUMENTS
