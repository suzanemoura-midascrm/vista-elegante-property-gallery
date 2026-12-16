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

## Project structure

- Keep the single-page property composition in `src/routes/index.tsx`; put interactive or long-form sections in `src/components/` so the route stays readable.
- Handle enquiries in `src/lib/contact.functions.ts` with the server-only client; the browser must never read `contact_submissions` because enquiries are private.
- Reference property photography and map imagery through `src/assets/*.asset.json` pointers to keep binary media out of the repository.
- Reuse the `offset-frame` CSS pseudo-element for decorative section layers, with responsive offsets inside existing gutters, so decoration never changes layout or causes page overflow.
- Scroll only the gallery thumbnail container when selection changes, respecting reduced motion, so following a photo never moves the page.

- Keep optional video and virtual-tour sources in `PropertyGallery` props; render only available media, unmount inactive players and preserve the main aspect ratio to avoid autoplay and layout shifts.
- Use the same 1600 px outer container cap for the header and property sections so their gutters stay aligned.
