#!/usr/bin/env bash
# Counts checked and total tasks per "## " section in IMPLEMENTATION_PLAN.md
f="${1:-IMPLEMENTATION_PLAN.md}"
awk '
/^## /{ if (sec != "") printf "%-60s %3d / %3d\n", sec, done, total; sec=$0; sub(/^## /,"",sec); done=0; total=0 }
/^- \[x\]/{ done++; total++; td++; tt++ }
/^- \[ \]/{ total++; tt++ }
END{ if (sec != "") printf "%-60s %3d / %3d\n", sec, done, total; printf "\nOVERALL %d / %d (%d%%)\n", td, tt, (tt?int(td*100/tt):0) }
' "$f"
