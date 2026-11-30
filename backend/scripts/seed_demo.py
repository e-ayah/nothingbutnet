"""Creates the demo account, its shots, two friends and leaderboard rows through the real API.

Usage, from backend/ (one command per line):
    export NBN_API=https://nothingbutnet-0l0a.onrender.com
    export NBN_DEMO_PASSWORD=<ask a PM - never commit it>
    python scripts/seed_demo.py ~/demo

~/demo holds the demo clips (*.mp4) - use at least 5, or the demo player shows as unranked
(the leaderboard needs 5 marked shots). Clips with "made" in the name are marked as makes.
Safe to run twice: accounts and friendships are reused, but each run adds more shots.
"""
import os, sys, time
from pathlib import Path
import requests

API = os.environ["NBN_API"]
PW = os.environ["NBN_DEMO_PASSWORD"]

# Demo friends: (email, name, username, makes out of 5). 5 shots each = the leaderboard minimum.
FRIENDS = [
    ("maya@nothingbutnet.app", "Maya Chen", "maya_demo", 4),
    ("leo@nothingbutnet.app", "Leo Park", "leo_demo", 3),
]


def check(r):
    """Stop with the server's message instead of a confusing crash later."""
    if r.status_code >= 400:
        raise SystemExit(f"{r.request.method} {r.url} -> {r.status_code}: {r.text}")
    return r


def signup_or_login(email, name, username):
    r = requests.post(f"{API}/auth/signup", json={"email": email, "password": PW, "name": name, "username": username}, timeout=120)
    if r.status_code == 400:                      # already exists → log in
        r = requests.post(f"{API}/auth/login", json={"email": email, "password": PW}, timeout=120)
    check(r)
    return {"Authorization": f"Bearer {r.json()['token']}"}


def upload(headers, clip):
    with open(clip, "rb") as f:
        return check(requests.post(f"{API}/sessions/upload", headers=headers, files={"file": (clip.name, f, "video/mp4")}, timeout=300)).json()


def upload_and_wait(headers, clip):
    up = upload(headers, clip)
    check(requests.post(f"{API}/analysis/analyze", headers=headers, json={"session_id": up["session_id"], "video_url": up["video_url"]}, timeout=60))
    for _ in range(100):
        s = check(requests.get(f"{API}/sessions/{up['session_id']}", headers=headers, timeout=60)).json()
        if s["status"] in ("done", "failed"):
            return s
        time.sleep(5)
    raise TimeoutError(clip.name)


def mark(headers, session_id, made):
    check(requests.patch(f"{API}/sessions/{session_id}", headers=headers, json={"made": made}, timeout=60))


clips = sorted(Path(sys.argv[1]).expanduser().glob("*.mp4"))
if not clips:
    raise SystemExit(f"No .mp4 clips in {sys.argv[1]}")

# 1. The demo account: real analyzed shots
demo = signup_or_login("demo@nothingbutnet.app", "Demo Player", "demo")
for clip in clips:
    s = upload_and_wait(demo, clip)
    mark(demo, s["session_id"], "made" in clip.name.lower())
    print(clip.name, s["status"], s.get("score"))

# 2. Two friends with 5 marked shots each so the leaderboard has ranked rows.
#    Their shots only need a made/missed answer, so they skip the slow analysis.
for email, name, username, makes in FRIENDS:
    friend = signup_or_login(email, name, username)
    for i in range(5):
        mark(friend, upload(friend, clips[0])["session_id"], i < makes)

    # demo sends the request (400/409 = already friends or already pending), friend accepts it
    r = requests.post(f"{API}/friends/requests", headers=demo, json={"username": username}, timeout=60)
    if r.status_code not in (400, 409):
        check(r)
    for req in check(requests.get(f"{API}/friends/requests", headers=friend, timeout=60)).json()["incoming"]:
        if req["from"]["username"] == "demo":
            check(requests.post(f"{API}/friends/requests/{req['request_id']}/accept", headers=friend, timeout=60))
    print(f"friend {username}: {makes}/5 makes")

board = check(requests.get(f"{API}/leaderboard?period=week", headers=demo, timeout=60)).json()
print("leaderboard:", [(row["rank"], row["name"], f"{row['made']}/{row['attempts']}") for row in board])
