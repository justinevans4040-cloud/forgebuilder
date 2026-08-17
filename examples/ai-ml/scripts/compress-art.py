from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / "public" / "art"
for p in sorted(root.glob("ff-*.png")):
    im = Image.open(p).convert("RGB")
    w, h = im.size
    max_w = 1400 if any(k in p.name for k in ("hero", "lesson", "lab")) else 720
    if w > max_w:
        nh = int(h * max_w / w)
        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)
    out = p.with_suffix(".jpg")
    im.save(out, "JPEG", quality=82, optimize=True)
    print(f"{p.name} -> {out.name} {out.stat().st_size // 1024}kb")
    p.unlink()
print("done")
