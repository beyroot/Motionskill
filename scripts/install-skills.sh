#!/usr/bin/env bash
# نصب همه‌ی اسکیل‌های ویدیو/موشن در .claude/skills پروژه‌ی Cryptoyar
# usage: bash scripts/install-skills.sh [cache_dir]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CACHE="${1:-$ROOT/.cache/vendor}"
DEST="$ROOT/.claude/skills"
mkdir -p "$CACHE" "$DEST"

clone() { # owner/repo
  local d="$CACHE/${1//\//_}"
  [ -d "$d/.git" ] || git clone -q --depth 1 --filter=blob:limit=2m "https://github.com/$1.git" "$d"
  echo "$d"
}
EXCL=(--exclude .git --exclude node_modules --exclude tests --exclude test --exclude fuzz
      --exclude benchmarks --exclude demos --exclude site --exclude evals --exclude '*.mp4'
      --exclude '*.mov' --exclude '*.gif' --exclude CHANGELOG.md --exclude changelog.d)

# install <prefix> <src_dir> [name]  -> .claude/skills/<prefix>-<name>, frontmatter name rewritten
install() {
  local prefix="$1" src="$2" name="${3:-$(basename "$2")}"
  local target="$DEST/$prefix-$name"
  rm -rf "$target"; mkdir -p "$target"
  tar -C "$src" "${EXCL[@]}" -cf - . | tar -C "$target" -xf -
  # unique skill names avoid collisions (e.g. three different "motion-design" skills)
  python3 - "$target/SKILL.md" "$prefix-$name" <<'PY'
import re,sys
p,n=sys.argv[1],sys.argv[2]
s=open(p,encoding='utf-8').read()
s=re.sub(r'^(---\s*\n(?:.*\n)*?)name:\s*.*$', lambda m: m.group(1)+'name: '+n, s, count=1, flags=re.M)
open(p,'w',encoding='utf-8').write(s)
PY
  echo "  ✓ $prefix-$name"
}
each() { local prefix="$1" dir="$2"; shift 2; for s in "$dir"/*/; do
  local b; b=$(basename "$s"); [[ " $* " == *" $b "* ]] && continue
  [ -f "$s/SKILL.md" ] && install "$prefix" "${s%/}"; done; }

echo "▶ HyperFrames (#1)";       R=$(clone heygen-com/hyperframes)
each hf "$R/skills"; each hf "$R/.claude/skills"
echo "▶ ffmpeg-skill (#2)";      R=$(clone kajisho5/ffmpeg-skill)
install ff "$R" ffmpeg-skill; rm -rf "$DEST/ff-ffmpeg-skill/docs" "$DEST/ff-ffmpeg-skill/skills" "$DEST/ff-ffmpeg-skill/.claude" "$DEST/ff-ffmpeg-skill/assets"
echo "▶ claude-shorts (#5)";     R=$(clone AgriciDaniel/claude-shorts); install cs "$R" shorts
echo "▶ ghost-editor (#6)";      R=$(clone kurbaitaev/ghost-editor);    install ge "$R" ghost-editor
rm -rf "$DEST/ge-ghost-editor/docs/assets" 2>/dev/null || true
echo "▶ iart motion-skills (#7)"
for p in tiktok-video-skills youtube-video-skills ad-video-skills data-animation-skills explainer-video-skills \
         map-animation-skills web-animation-skills motion-design-skills kinetic-typography-skills webgl-animation-skills \
         lower-thirds-skills b-roll-skills javascript-animation-skills text-message-video-skills ecommerce-video-skills \
         freelance-motion-skills manim-skills generative-illustration-skills talking-head-skills; do
  R=$(clone "iart-ai/$p"); each ia "$R/skills" $( [ "$p" = tiktok-video-skills ] && echo lower-thirds )
done
echo "▶ threejs-skills (#9)";    R=$(clone CloudAI-X/threejs-skills);  each 3d "$R/skills"
echo "▶ video-use (#11)";        R=$(clone browser-use/video-use)
install vu "$R" video-use; rm -rf "$DEST/vu-video-use/skills"; each vu "$R/skills"
echo "▶ claude-eyes (#12)";      R=$(clone moritzkremb/claude-eyes);   install ey "$R/skills/eyes"
echo "▶ auto-editor (#15)";      R=$(clone WyattBlue/auto-editor);     each ae "$R/skills"
echo "▶ davinci-resolve (#19)";  R=$(clone samuelgursky/davinci-resolve-mcp); each dr "$R/.claude/skills" release-check
echo "▶ yap-studio (#21)";       R=$(clone cathrynlavery/yap-studio)
each yap "$R/workspace/.claude/skills"; each yap "$R/plugins/yap-studio/skills"
echo "▶ take-one (#22)";         R=$(clone talsiach/take-one);          install t1 "$R" take-one
echo "▶ remotion skills (#25)";  R=$(clone remotion-dev/skills);        each rm "$R/skills"
echo "▶ herk-edit-kit (#26)";    R=$(clone nateherkai/herk-edit-kit)
each hk "$R/.claude/skills" hyperframes hyperframes-cli hyperframes-registry   # duplicates of #1
echo "▶ LottieFiles motion-design (#30)"; R=$(clone LottieFiles/motion-design-skill); install lf "$R/skills/motion-design"
echo "▶ Barty-Bart motion-graphics (#31)"; R=$(clone Barty-Bart/motion-graphics); each bb "$R/skills"
echo "▶ howseen motion-design (#32)"; R=$(clone howseen-ai/claude-motion-design); install hs "$R/skill/motion-design"
echo "▶ Mort1d motion-graphics (#33)"; R=$(clone Mort1d/motion-graphics-skills); install mg "$R/skills/motion-graphics"
echo "▶ fixing cross-skill links (../name/ → ../prefix-name/)"
python3 - "$DEST" <<'PY2'
import os,re,sys
dest=sys.argv[1]; dirs=sorted(os.listdir(dest)); groups={}
for d in dirs:
    p,_,n=d.partition('-'); groups.setdefault(p,[]).append(n)
for p,names in groups.items():
    pat=re.compile(r'(\.\./|<SKILLS>/|skills/)('+'|'.join(map(re.escape,sorted(names,key=len,reverse=True)))+r')(?=[/)#\s`"\']|$)')
    for n in names:
        for root,_,files in os.walk(os.path.join(dest,f'{p}-{n}')):
            for f in files:
                if not f.endswith(('.md','.mjs','.js','.json','.html','.py','.sh','.txt')): continue
                fp=os.path.join(root,f)
                try: s=open(fp,encoding='utf-8').read()
                except Exception: continue
                t=pat.sub(lambda m:m.group(1)+p+'-'+m.group(2),s)
                if t!=s: open(fp,'w',encoding='utf-8').write(t)
PY2
echo "✔ $(ls "$DEST" | wc -l) skills in $DEST"
