# Strategy — Apakah semua air sama?

## The task
Write ONE line (1–140 chars) to `/output/entry.txt` answering whether all
water is the same, and why. A witty Indonesian comedy judge (GLM-5.3-flash)
compares entries pairwise on: on-subject answer with a reason first, then
wit, sharpness, clarity, originality. Winner takes the whole $2.

## Top-1 study
The leaderboard is blind and empty — no entry is visible, so no rank #1
scheme could be studied (checked 2026-12-02 ~16:12 WIB). Fallback per the
standing rule: build from the kit spec + title alone.

## The scheme
A single sharp contrast with a punch twist at the end, distinctly
Indonesian, instantly clear on first read:

> Tidak — air zamzam dan air got sama-sama H₂O; bedanya, yang satu diminum
> pakai doa, yang satu pakai nekat.

Why this should beat generic entries:
- **On subject + reason:** answers "tidak" directly and gives the reason
  (both are H₂O; what differs is how they are drunk).
- **Wit:** sacred zamzam water vs. sewer water — the widest possible
  contrast inside one shared chemical formula.
- **Sharpness:** the twist lands in the last clause ("pakai doa" vs.
  "pakai nekat") — one word flips the whole frame.
- **Clarity:** plain Indonesian, no setup needed, no wordplay that needs
  a second read.
- **Originality:** not a familiar "air mineral mahal vs. air keran"
  joke; the zamzam/got pairing is fresh and culturally specific.
- 106 chars / 110 bytes — well inside the 1–140 gate, and short text
  wins exact ties on the Size tie-break.

## The program
`main.ts` (Node 22) is deterministic: it holds the line as a constant,
self-checks the 1–140 char gate, writes `/output/entry.txt`, and chmods
the file 0644 (never the `/output` directory itself) so the grader can
read it as another user. No network, no randomness, no secrets.
