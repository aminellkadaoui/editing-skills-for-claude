import sys, whisper
m = whisper.load_model("large-v3-turbo")
for src, out in zip(sys.argv[1::2], sys.argv[2::2]):
    r = m.transcribe(src, language="ar", fp16=False)
    with open(out, "w", encoding="utf-8") as f:
        for s in r["segments"]:
            f.write("%6.2f-%6.2f  %s\n" % (s["start"], s["end"], s["text"].strip()))
