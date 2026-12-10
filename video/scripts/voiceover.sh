#!/usr/bin/env bash
# Generates public/voiceover.mp3 with ElevenLabs ("Derek").
# Needs ELEVENLABS_API_KEY in video/.env (git-ignored) or the environment.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env ] && set -a && . ./.env && set +a
: "${ELEVENLABS_API_KEY:?Add ELEVENLABS_API_KEY=... to video/.env}"
VOICE_ID="${VOICE_ID:-Q0Et7LOU7VpeoeCRQAVS}"
# "WRKSTREAM" is written as "Work Stream" in voiceover.txt so it is pronounced right.
BODY=$(python3 -c 'import json,sys; print(json.dumps({"text": open("scripts/voiceover.txt").read(), "model_id": "eleven_multilingual_v2", "voice_settings": {"stability": 0.5, "similarity_boost": 0.8, "style": 0.15, "use_speaker_boost": True}}))')
curl -sS --fail-with-body -X POST "https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_192" \
  -H "xi-api-key: ${ELEVENLABS_API_KEY}" -H "content-type: application/json" \
  --data "$BODY" -o public/voiceover.mp3
echo "Saved public/voiceover.mp3 ($(ffprobe -v error -show_entries format=duration -of csv=p=0 public/voiceover.mp3)s)"
