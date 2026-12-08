<!-- antislop:start -->
## antislop
For UI, copy, people, mobile layout, or code comments work, read `antislop.md` (core) and then the skill for the task:
- UI / visual: `/home/drnitz/.agents/skills/antislop-ui/SKILL.md`
- Copy & text: `/home/drnitz/.agents/skills/antislop-copywriting/SKILL.md`
- People: `/home/drnitz/.agents/skills/antislop-human/SKILL.md`
- Mobile / responsive: `/home/drnitz/.agents/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `/home/drnitz/.agents/skills/antislop-code/SKILL.md`
Before starting, follow the core's "Two Usage Modes" section in strict order: explicit session instruction first, then global preference, then ask. A session instruction always wins. For a resolved mode, say `antislop active: <mode> (session override).` or `antislop active: <mode> (global preference).` once before presenting findings or making edits, using the actual mode and source. Acknowledging the user's request without naming the source does not replace this notice.
<!-- antislop:end -->

<!-- drnitz-voice:start -->
## drnitz-voice
For any words that will appear on drnitz.com — page copy, project cards, README, Play Store listing, clinical notes, release notes, `llms.txt` — read `/home/drnitz/.agents/skills/drnitz-voice/SKILL.md` first, then its `references/registers.md` for the surface and `references/audit.md` for review. This skill wins on wording; antislop wins on markup and accessibility. Do not import Philippines MBBS content from `drdreams-writing` into this site.
<!-- drnitz-voice:end -->
