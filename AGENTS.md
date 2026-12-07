<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Prerender the homepage and every dedicated service route in vite.config.ts, then collect static files into dist/ so Render serves direct page links without a server.
- Every site form posts to one FastAPI endpoint (`backend/main.py`, `POST /api/submit`, hosted separately on Render) via `src/lib/submit-form.ts`; the frontend finds it through `VITE_API_URL` at build time because the static site has no server of its own.
- The backend sends mail through the Gmail API with an OAuth refresh token read from env vars; secrets never live in the repo (`backend/.env.example` lists names only). Backend tests: `pytest` in `backend/`.
- Import generated HVAC imagery from project assets and reuse it in service data and the specialist gallery so the card and detail view stay consistent.
- Keep image-led service stories in shared service-imagery data and render business stories with VisualServices; captions and honest illustration labels stay consistent across the page.
- Resolve detailed-service and process card imagery from service-imagery data; reuse relevant assets instead of creating independent card image lists.
- Give every text card its own reference image from service-imagery data; no image repeats across the detail, process, partner and industry sections.

- Keep the four static service routes on a shared ServicePage with service-specific content and typed SERVICE_LINKS; this keeps navigation, imagery and enquiries consistent without duplicating layouts.
