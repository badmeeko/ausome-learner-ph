# Batch-generate offline MP3 voice clips for Ausome Learner PH (en-PH-RosaNeural + fil-PH-BlessicaNeural)
import argparse
import asyncio
import json
import os
import subprocess
import tempfile
import edge_tts

DEFAULT_VOICE = "en-PH-RosaNeural"
VOICE_SETTINGS = {
    "en-PH-RosaNeural": ("-6%", "+2Hz"),
    "fil-PH-BlessicaNeural": ("-8%", "+0Hz"),
}
DEFAULT_PAUSE_SEC = 0.45
CONCURRENCY = 6

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
JOBS_FILE = os.path.join(SCRIPT_DIR, "voice-jobs.json")
OPT_MAP_FILE = os.path.join(SCRIPT_DIR, "option-map.json")
VOICE_OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "web", "assets", "voice"))
MANIFEST_FILE = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "web", "js", "voiceManifest.js"))

os.makedirs(VOICE_OUT_DIR, exist_ok=True)


async def synth_segment_with_retry(text, voice, out_mp3, retries=4):
    rate, pitch = VOICE_SETTINGS.get(voice, ("-6%", "+0Hz"))
    for attempt in range(retries):
        try:
            comm = edge_tts.Communicate(text, voice=voice, rate=rate, pitch=pitch)
            await comm.save(out_mp3)
            if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 200:
                return
        except Exception as e:
            if attempt == retries - 1:
                raise e
            await asyncio.sleep(1.5 * (attempt + 1))


def normalize_segments(raw_segments):
    out = []
    for s in raw_segments:
        if isinstance(s, dict):
            txt = str(s.get("text", "")).strip()
            voice = s.get("voice") or DEFAULT_VOICE
            pause = float(s.get("pauseAfter", DEFAULT_PAUSE_SEC))
        else:
            txt = str(s).strip()
            voice = DEFAULT_VOICE
            pause = DEFAULT_PAUSE_SEC
        if txt:
            out.append((txt, voice, max(0.04, min(1.0, pause))))
    return out


def make_silence_wav(tmp, pause_sec, cache):
    key = round(pause_sec, 2)
    if key in cache:
        return cache[key]
    wav_path = os.path.join(tmp, f"sil_{int(key * 1000)}.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", f"{key:.2f}", wav_path],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
    )
    cache[key] = wav_path
    return wav_path


async def generate_one(job, sem, stats, force_prefixes):
    clip_id = job["id"]
    segments = normalize_segments(job["segments"])
    out_path = os.path.join(VOICE_OUT_DIR, f"{clip_id}.mp3")

    force = any(clip_id.startswith(p) for p in force_prefixes)
    if not force and os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        stats["done"] += 1
        return clip_id

    async with sem:
        with tempfile.TemporaryDirectory() as tmp:
            if len(segments) == 1:
                txt, voice, _ = segments[0]
                raw_mp3 = os.path.join(tmp, "seg_0.mp3")
                await synth_segment_with_retry(txt, voice, raw_mp3)
                subprocess.run(
                    ["ffmpeg", "-y", "-i", raw_mp3, "-ar", "24000", "-ac", "1", "-codec:a", "libmp3lame", "-b:a", "48k", out_path],
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
                )
            else:
                sil_cache = {}
                seg_files = []
                has_inline = any(p < 0.25 for (_, _, p) in segments[:-1])
                for idx, (txt, voice, pause_after) in enumerate(segments):
                    raw_mp3 = os.path.join(tmp, f"seg_{idx}.mp3")
                    seg_wav = os.path.join(tmp, f"seg_{idx}.wav")
                    await synth_segment_with_retry(txt, voice, raw_mp3)
                    cmd = ["ffmpeg", "-y", "-i", raw_mp3, "-ar", "24000", "-ac", "1"]
                    if has_inline:
                        cmd += [
                            "-af",
                            "silenceremove=start_periods=1:start_silence=0.015:start_threshold=-45dB,"
                            "areverse,"
                            "silenceremove=start_periods=1:start_silence=0.015:start_threshold=-45dB,"
                            "areverse"
                        ]
                    cmd.append(seg_wav)
                    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
                    seg_files.append(seg_wav)
                    if idx < len(segments) - 1:
                        seg_files.append(make_silence_wav(tmp, pause_after, sil_cache))

                concat_txt = os.path.join(tmp, "concat.txt")
                with open(concat_txt, "w", encoding="utf-8") as f:
                    for sf in seg_files:
                        f.write(f"file '{sf.replace(os.sep, '/')}'\n")
                subprocess.run(
                    ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", concat_txt, "-codec:a", "libmp3lame", "-b:a", "48k", out_path],
                    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True
                )

        stats["done"] += 1
        stats["regenerated"] += 1
        if stats["regenerated"] % 25 == 0 or stats["done"] == stats["total"]:
            print(f"Progress: {stats['done']} / {stats['total']} (generated {stats['regenerated']})", flush=True)
        return clip_id


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--force-prefix", action="append", default=[])
    args = parser.parse_args()

    with open(JOBS_FILE, "r", encoding="utf-8") as f:
        jobs = json.load(f)
    with open(OPT_MAP_FILE, "r", encoding="utf-8") as f:
        opt_map = json.load(f)

    sem = asyncio.Semaphore(CONCURRENCY)
    stats = {"done": 0, "regenerated": 0, "total": len(jobs)}
    print(f"Generating {len(jobs)} offline MP3 clips for Ausome Learner PH...", flush=True)

    completed_ids = await asyncio.gather(*[generate_one(job, sem, stats, args.force_prefix) for job in jobs])
    manifest = {cid: f"assets/voice/{cid}.mp3" for cid in sorted(completed_ids)}

    with open(MANIFEST_FILE, "w", encoding="utf-8") as f:
        f.write("// Auto-generated offline voice manifest for Ausome Learner PH\n")
        f.write("const VOICE_MANIFEST = " + json.dumps(manifest, indent=2) + ";\n")
        f.write("const OPTION_AUDIO_MAP = " + json.dumps(opt_map, indent=2) + ";\n")

    total_bytes = sum(os.path.getsize(os.path.join(VOICE_OUT_DIR, f"{cid}.mp3")) for cid in completed_ids)
    print(f"\nDONE! {len(completed_ids)} clips ({total_bytes / (1024*1024):.2f} MB) -> {MANIFEST_FILE}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
