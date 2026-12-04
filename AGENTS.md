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

## Application rules
- Custom field definitions are owner-scoped and module-specific; keep stable UUID keys and preserve hidden values in record JSON, including on updates.
- Enforce custom-field validation in database triggers; legacy updates may retain blank newly required fields, while new records must fill them.
- Report PDFs filter empty values before creating sections and resolve complete client data with explicit query-error handling.
- Document numbers remain globally unique under existing constraints; serialize allocation by prefix/year and skip numbers already used without changing existing documents.
- Merge registered and guest appointments through the shared dashboard helper so both scheduling paths have identical ordering and eligibility rules.
- Reject failed dashboard reads instead of presenting fabricated zero totals; refresh indicators periodically while the page is open.
- Keep settings and alert header shortcuts in the shared AppShell actions so desktop and mobile expose the same navigation.
