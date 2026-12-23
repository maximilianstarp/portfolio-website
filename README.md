# Portfolio-Website

Statische Portfolio-Seite (Astro) von Maximilian Starp. Ausgeliefert von einem nginx-Container
hinter dem gemeinsamen `infrastructure-nginx` (Workflow: `../workflow.md`, Update-Option B).

## Inhalte pflegen

Alle Fakten stehen in **`web/src/data/site.ts`** (Master-Datensatz):

- `projects` – Case Studies (Problem, Methode, Trade-offs, Ergebnis)
- `education`, `research`, `scholarships`, `awards`, `work`, `policy` – Stationen
- `now` und `site.updated` – einmal pro Quartal aktualisieren
- `flags.ventures` / `flags.books` – Backlog-Seiten einschalten (Seite + Navigation)
- `cvVariants[].file` – Pfad zum PDF, sobald es unter `web/public/cv/` liegt
- `legal.address` – Anschrift fürs Impressum (Pflicht vor dem Livegang)

## Lokal

```bash
cd web && npm install && npm run dev        # http://localhost:4321
npm run check && npm run build              # Typecheck + statischer Build nach dist/
docker compose up -d --build                # Produktions-Image lokal: http://127.0.0.1:8080
```

## Veröffentlichen

```bash
git switch dev   # … arbeiten, committen …
./deploy/sync-branches.sh --yes   # Check + Build, prod = dev, beide pushen
```

Der Server zieht `prod` über `/opt/infrastructure/deploy/auto-deploy.sh` (alle 5 Min.).
Indexierung erst mit `ALLOW_INDEXING=true` in der Server-`.env`.
