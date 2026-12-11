# Turns docs/i18n_strings.md (the team's strings table) into src/core/strings.json
import json, re, sys
md = open(sys.argv[1], encoding="utf-8").read()
out = {"en": {}, "si": {}, "ta": {}}
for line in md.splitlines():
    if not line.startswith("| ") or line.startswith("| Key") or line.startswith("|---"):
        continue
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    if len(cells) != 4 or not re.match(r"^[a-z0-9_.]+$", cells[0]):
        continue
    k, en, si, ta = cells
    out["en"][k], out["si"][k], out["ta"][k] = en, si, ta
json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(out["en"]), "strings")
