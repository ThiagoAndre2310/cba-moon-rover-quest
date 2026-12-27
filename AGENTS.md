<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Page sections live in `src/components/site/`, one file per section, composed in the page's file under `src/routes/`; header, footer and `<main>` are in `__root.tsx`. Why: keeps each composition independent and the frame shared.
- Lists the team supplies (members, mentors, partners, events, resources) are typed arrays in `src/components/site/data.ts`; sections render an empty "por anunciar" state when a list is empty. Why: adding real entries is a data edit, and nothing invented reaches the site.
- Brand colors, gradients, fonts and motion classes are tokens/utilities in `src/styles.css`; components use them (`bg-navy`, `text-glow`, `eyebrow`, `reveal`), never hex values. Why: one place to retune the identity.
- Motion uses the `Reveal` component and `useParallax` hook plus CSS; no animation library. Why: small bundle and consistent reduced-motion handling.
- Shared copy constants (nav items, contact email) live in `src/components/site/content.ts`. Why: header, footer and CTA stay in sync.
