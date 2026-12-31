#!/usr/bin/env bash
# Avgjør om Netlify skal bygge. Kjøres som [build].ignore.
# Netlify-dokumentasjonen: exit 0 = hopp over bygget, exit 1 = bygg.
# https://docs.netlify.com/configure-builds/ignore-builds/
set -u

# Uten forrige bygg, eller når cache er tømt (CACHED_COMMIT_REF == COMMIT_REF),
# skal vi alltid bygge. Ellers kan «Retry without cache» hoppes over.
if [ -z "${CACHED_COMMIT_REF:-}" ] || [ -z "${COMMIT_REF:-}" ] || [ "${CACHED_COMMIT_REF}" = "${COMMIT_REF}" ]; then
  exit 1
fi

# Bygg når nettstedfiler er endret. Ikke ekskluder alle *.md: innholdet ligger i
# content/**/*.md, og Markdown under content/ skal alltid utløse bygg.
# git diff --quiet: 0 = ingen forskjell, 1 = forskjell, annet = feil (bygg for sikkerhets skyld).
git diff --quiet "${CACHED_COMMIT_REF}" "${COMMIT_REF}" -- . \
  ':(exclude)docs/' \
  ':(exclude).github/' \
  ':(exclude)AGENTS.md' \
  ':(exclude)DESIGN.md' \
  ':(exclude)PRODUCT.md' \
  ':(exclude)README.md' \
  ':(exclude).gitignore'
status=$?

if [ "$status" -eq 0 ]; then
  exit 0
fi

exit 1
