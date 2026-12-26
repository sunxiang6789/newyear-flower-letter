"""Original 033 score, authored for the camellia gift. No imported music."""
import json, math, random, struct
from pathlib import Path
rng=random.Random(271027)
# 16 bars, 80 BPM, 4/4. 48-second repeat.
# A gently changing harmonic field, asymmetric melody and deliberately sparse voicings.
# [bass, piano upper tones, warm strings, harp tones]
bars=[
(38,[57,64,66],[54,57,62,64],[69,74,76]),
(37,[57,59,64],[52,57,61,66],[71,73,76]),
(35,[54,57,62],[54,57,59,64],[66,69,74]),
(43,[55,59,66],[55,59,62,66],[67,71,76]),
(40,[55,59,66],[55,59,62,66],[67,71,74]),
(42,[57,62,64],[54,57,62,64],[69,74,76]),
(43,[55,59,64],[55,59,62,64],[67,71,76]),
(45,[57,62,64],[54,57,62,64],[69,74,76]),
(35,[54,59,66],[54,57,59,66],[66,71,74]),
(43,[55,59,66],[55,59,62,66],[67,71,78]),
(45,[57,62,66],[54,57,62,66],[69,74,76]),
(45,[57,61,66],[54,57,61,66],[69,73,78]),
(43,[55,59,64],[55,59,62,64],[67,71,76]),
(40,[55,59,66],[55,59,62,66],[67,74,78]),
(45,[57,62,64],[54,57,62,64],[69,74,76]),
(38,[54,59,64],[54,57,62,64],[66,71,76]),
]
# Original melody: note events [beat, pitch, beat length, dynamic]. Recurring but not a rigid motif.
melodies=[
[(.5,74,1.1,61),(2,76,1.55,54)],
[(.2,73,1.55,56),(2.55,69,1.15,52)],
[(.0,71,.85,61),(1.1,74,1.15,65),(2.6,78,1.25,63)],
[(.35,76,1.6,61),(2.5,74,1.2,52)],
[(.5,71,1.6,54),(2.2,69,.95,50)],
[(.15,74,1.25,58),(1.65,73,.65,51),(2.6,76,1.1,58)],
[(.0,74,1.9,58),(2.5,71,1.05,52)],
[(.5,69,2.4,54)],
[(.0,66,1.2,53),(1.6,71,.7,60),(2.6,74,1.2,58)],
[(.25,76,2.0,63)],
[(.45,74,.9,57),(1.8,78,1.7,64)],
[(.0,76,1.15,59),(1.5,73,1.45,53)],
[(.45,71,1.4,55),(2.3,74,1.15,60)],
[(.1,78,1.2,64),(1.7,76,1.4,56)],
[(.3,74,1.7,57),(2.45,69,1.1,50)],
[(.2,71,.9,53),(1.45,66,1.2,49)],
]
events=[]
# instrument 0 = concert piano, 1 = warm strings, 2 = orchestral harp.
beat=.75
def note(inst, t, n, dur, v):
    seconds=t*beat
    events.append(dict(inst=inst,t=seconds,n=n,dur=dur*beat,v=max(1,min(127,v))))
for j,(bass,chord,strg,harp) in enumerate(bars):
    t=j*4
    # broken intervals in the left hand, never a uniform octave ostinato.
    note(0,t+.04,bass,2.7,47+(3 if j in (2,3,10,11) else 0))
    note(0,t+1.28,bass+12,2.05,36)
    if j%4!=3:
        note(0,t+3.1,chord[0]-12,.86,38)
    # subtle hand roll (human timing), 2–3 upper voices; no rigid repeated chord strikes
    for k,n in enumerate(chord):
        note(0,t+0.48+k*.034,n,1.7+(k*.08),41+k)
    if j%2==1:
        note(0,t+2.48,chord[1],1.15,40)
        note(0,t+2.60,chord[2],1.05,43)
    # Sustained soft internal string voicing with long tails and small dynamic shift
    swell=[0,2,5,6,2,1,0,-2,-1,2,4,2,1,0,-3,-4][j]
    for k,n in enumerate(strg):
        note(1,t+.22+k*.07,n,3.88-k*.08,34+swell + (3 if k==3 else 0))
    # restrained transparent accents, not a constant tinkling topper
    if j in (1,2,3,5,8,10,12,14):
        for k,n in enumerate(harp[:(3 if j in (2,3) else 2)]):
            note(2,t+2.15+k*.25,n,.92,36+k*2)
    for bt,n,d,v in melodies[j]:
        note(0,t+bt+.025+rng.uniform(-.014,.014),n,d,v)
# Render two full repetitions plus a preceding half-second for natural tails, no abrupt starts.
# The second 48-s segment is the true cycle.
all_events=[]
for cycle in range(3):
    for e in events:
        all_events.append({**e,'t':e['t']+cycle*48+0.1})
Path('score-events.json').write_text(json.dumps(all_events,indent=2))
# Standard MIDI Type 1 for user-editable source; no external composition files.
def vlq(n):
    arr=[n&127];n>>=7
    while n:
        arr.append((n&127)|128);n>>=7
    return bytes(reversed(arr))
def track(b):return b'MTrk'+struct.pack('>I',len(b))+b
tempo=track(b'\x00\xff\x51\x03'+bytes([0x0b,0x71,0xb0])+b'\x00\xff\x2f\x00') # 750000 microsecs
tracks=[tempo]
for inst,prog in [(0,0),(1,48),(2,46)]:
    ev=[]
    for e in events:
        if e['inst']==inst:
            st=round(e['t']/beat*480); et=round((e['t']+e['dur'])/beat*480)
            ev += [(st,1,bytes([0x90|inst,e['n'],e['v']])),(et,0,bytes([0x80|inst,e['n'],0]))]
    ev.sort()
    out=b'\x00'+bytes([0xc0|inst,prog]); last=0
    for t,k,x in ev:
        out+=vlq(t-last)+x;last=t
    out+=b'\x00\xff\x2f\x00'
    tracks.append(track(out))
Path('033-花开晨曦.mid').write_bytes(b'MThd'+struct.pack('>IHHH',6,1,len(tracks),480)+b''.join(tracks))
print(len(events),'original note events; 48 second score')
