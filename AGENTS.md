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

- Netlify is the main host; the AI advisor uses OPENAI_API_KEY (set in Netlify env) and falls back to the Lovable gateway key, because the gateway key only exists on Lovable hosting.

- Keep logo artwork in immutable asset pointers and choose the supplied reverse variant on dark surfaces; this preserves the locked brand artwork without colour filters or enclosing boxes.

- Resolve official logo pointers against the public Lovable asset origin in `src/lib/brand-assets.ts`; Netlify does not serve Lovable's relative asset infrastructure paths.

- Select homepage digital products explicitly in a browser-safe helper independently of ecosystem visibility; hiding a venture from the ecosystem does not automatically classify it as a product.
