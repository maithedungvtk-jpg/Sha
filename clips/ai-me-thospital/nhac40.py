#!/usr/bin/env python3
"""Bản 40,000 s của nhac.py cho clip v5, v6 và 45,000 s cho v7: cùng nhạc cụ, hòa âm, giai điệu, 120 phách/phút; chỉ xếp lại mốc.
Tổng hợp hoàn toàn bằng numpy, không dùng mẫu âm. Chạy: python3 nhac40.py
Cần numpy, ffmpeg. Ra nhac40.wav (48 kHz, stereo, 24 bit) và nhac40.mp3."""
import re, subprocess, sys, wave
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
B = sys.argv[1] if sys.argv[1:] else ''      # python3 nhac40.py b: mốc bảng khối lượng của v6, ra nhac40b.wav
C7 = B == 'c'                        # python3 nhac40.py c: bản 45 giây của v7, chèn 5 giây ở 23–28, ra nhac45.wav
Q = 5 if C7 else 0; LUI = 0         # LUI: độ dời của các mốc đang ghi
SR, DUR = 48000, 40 + Q
N = SR * DUR
BEAT = 0.5
LUFS, TRAN = -14.0, -1.5            # trần -1,5 để mp3 vẫn dưới -1 dBTP
rng = np.random.default_rng(2026)

LANG = (25.6 + Q, 26.0 + Q)                 # lặng trước khi nắn ống
NHAN = [6, 8, 10, 12, 14, 16, 18]        # tiếng "tách" khi nhãn AI hiện, cảnh 3-9
HE = [20, 20.5, 21, 21.5, 22, 22.25, 22.5]  # 7 hệ bật lên, cảnh 10

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(round(d * SR))) / SR

def loc(x, lo=0, hi=0, bac=2):
    """Lọc bằng FFT: lo = cắt trầm, hi = cắt cao (Hz)."""
    n = 2 ** int(np.ceil(np.log2(len(x) + 4096)))
    f = np.fft.rfftfreq(n, 1 / SR)
    g = np.ones_like(f)
    if lo: g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * bac))
    if hi: g *= 1 / np.sqrt(1 + (f / hi) ** (2 * bac))
    return np.fft.irfft(np.fft.rfft(x, n) * g, n)[:len(x)]

def bao(x, a=.002, r=.01):
    """Vào, ra mềm để không lụp bụp."""
    x = x.copy(); na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    x[:na] *= np.linspace(0, 1, na); x[-nr:] *= np.linspace(1, 0, nr)
    return x

def cua(f, d, hoa=24):
    """Răng cưa cộng hài, không gập phổ."""
    t = tt(d); p = rng.random() * 6.283
    return sum(np.sin(2*np.pi*f*k*t + p*k) / k
               for k in range(1, hoa + 1) if f * k < 16000) * .55

def dat(bus, x, t, g=1., pan=0.):
    i = int(round((t + LUI) * SR)); x = x[:max(0, N - i)]
    a = (pan + 1) * np.pi / 4
    bus[0, i:i+len(x)] += x * g * np.cos(a) * 1.414
    bus[1, i:i+len(x)] += x * g * np.sin(a) * 1.414

# ---------- nhạc cụ ----------
def kick():
    t = tt(.34)
    ph = 2 * np.pi * (48 * t + 130 * .028 * (1 - np.exp(-t / .028)))
    x = np.sin(ph) * np.exp(-t / .12)
    x += loc(rng.standard_normal(len(t)), 1500, 7000) * np.exp(-t / .004) * .35
    return bao(np.tanh(1.6 * x), .0005, .03)
def clap():
    t = tt(.28); e = np.exp(-t / .07)
    for d in (0, .011, .022): e += (t >= d) * np.exp(-np.maximum(t - d, 0) / .004)
    x = loc(rng.standard_normal(len(t)), 900, 7500) * e * .6
    return bao(x + np.sin(2*np.pi*190*t) * np.exp(-t/.045) * .4, .0005, .03)
def hat(mo=False):
    t = tt(.22 if mo else .06)
    return bao(loc(rng.standard_normal(len(t)), 7500, 15000, 3)
               * np.exp(-t / (.075 if mo else .016)), .0005, .01)
def tom(f):
    t = tt(.2); ph = 2*np.pi*(f*t + f*.6*.03*(1-np.exp(-t/.03)))
    x = np.sin(ph)*np.exp(-t/.08) + loc(rng.standard_normal(len(t)), 600, 5000)*np.exp(-t/.03)*.5
    return bao(x, .0005, .02)
def bass(m, d):
    t = tt(d); f = hz(m)
    x = .6 * np.sin(2*np.pi*f*t) + loc(cua(f, d, 24), 70, 1100) * 1.1   # nhiều hài để loa điện thoại nghe được
    return bao(np.tanh(1.3 * x) * np.exp(-t / (d * 1.6)), .004, .025)
def pad(ms, d, hi):
    L, R = np.zeros(int(round(d*SR))), np.zeros(int(round(d*SR)))
    for m in ms:
        for c in (-.09, 0, .08):
            s = cua(hz(m + c), d, 16); L += s * (.6 - c*3); R += s * (.6 + c*3)
    return [bao(loc(s, 180, hi), .03, .08) / len(ms) for s in (L, R)]
def gay(m, d=.3, hi=3500):
    t = tt(d)
    return bao(loc(cua(hz(m), d, 14), 150, hi) * np.exp(-t / .09), .001, .03)
def chuong(m, d=.9):
    t = tt(d); f = hz(m)
    x = np.sin(2*np.pi*f*t + 1.8*np.exp(-t/.09)*np.sin(4*np.pi*f*t)) * np.exp(-t/.3)
    return bao(x + .3*np.sin(6*np.pi*f*t)*np.exp(-t/.06), .001, .05)
def dan(m, d):
    t = tt(d); vib = .08 * np.sin(2*np.pi*5.5*t) * np.minimum(t/.2, 1)
    f = hz(m); ph = 2*np.pi*np.cumsum(f * 2**(vib/12)) / SR
    x = sum(np.sin(k*ph)/k for k in range(1, 9))
    return bao(loc(x, 200, 4500) * np.exp(-t/(d*1.5)), .006, .05)
def tach():
    """Tiếng "tách": hai xung ngắn cách 14 ms."""
    t = tt(.09); x = np.zeros_like(t)
    for d, f, g in ((0, 2400, 1.), (.014, 3700, .8)):
        u = np.maximum(t - d, 0); o = t >= d
        x += o * g * np.sin(2*np.pi*f*u) * np.exp(-u/.007)
        x += o * g * .6 * loc(rng.standard_normal(len(t)), 3000, 11000) * np.exp(-u/.0025)
    return bao(x, .0003, .01)
def gio(d, dinh=.35):
    """Gió lướt: nhiễu qua dải lọc quét, có sẵn từ khung đầu."""
    n = int(d*SR); q = np.linspace(0, 1, n)
    muc = np.where(q < dinh, .45 + .55*q/dinh, np.maximum(0, (1-q)/(1-dinh))**1.6)
    dai = [loc(rng.standard_normal(n), f*.75, f*1.35) for f in (400, 800, 1600, 3200, 6000)]
    vt = 4 * np.where(q < dinh, .35 + .65*q/dinh, 1 - .9*(q-dinh)/(1-dinh))
    return muc * sum(b * np.exp(-((vt - i)/.8)**2) for i, b in enumerate(dai))

# ---------- phối ----------
trong, bas, nen, giai, fx = (np.zeros((2, N)) for _ in range(5))
K, C, H, HO = kick(), clap(), hat(), hat(True)
luc_kick = []
def danh_kick(t, g=1.):
    dat(trong, K, t, .95 * g); luc_kick.append(t + LUI)
def don(t0):
    """Dồn trống một phách: 8 nốt móc tam, mạnh dần."""
    for i in range(8):
        dat(trong, tom(130 + 14*i), t0 + i*BEAT/8, .17 + .04*i, -.4 + .8*i/7)
        dat(trong, C, t0 + i*BEAT/8, .05 + .025*i)
def nhip(t0, t1, manh=1., day=False):
    for i in range(int(round((t1 - t0) / BEAT))):
        t = t0 + i * BEAT
        danh_kick(t, manh)
        if i % 2: dat(trong, C, t, .62 * manh)
        dat(trong, HO if day else H, t + .25, .30 * manh, .2)
        if day:
            for q in (.125, .375): dat(trong, H, t + q, .15, -.3)

# 0–3: trống từ mẫu đầu tiên, gió lướt
nhip(0, 3, day=True)
for i in range(12): dat(bas, bass(33, .23), i*.25, .5)
G1, G2 = gio(3.0), gio(3.0)
fx[0, :len(G1)] += G1*.5 + G2*.15; fx[1, :len(G2)] += G2*.5 + G1*.15
# 3–6: chỉ còn bass, dồn trống phách cuối
for t, m, d in ((3, 33, .95), (4, 31, .95), (5, 31, .48)): dat(bas, bass(m, d), t, .40)
don(5.5)
# 6–20: 7 AI, mỗi AI 2 giây
HOA = {6: (33, [57,60,64]), 8: (29, [57,60,65]), 10: (36, [55,60,64]), 12: (31, [55,59,62]),
       14: (33, [57,60,64]), 16: (29, [57,60,65]), 18: (31, [55,59,62])}
for t0, (goc, hop) in HOA.items():
    nhip(t0, t0 + (1.5 if t0 == 18 else 2), day=t0 >= 12)
    for i in range(8): dat(bas, bass(goc + (12 if i % 4 == 3 else 0), .22), t0 + i*.25, .5)
    if t0 >= 8:
        for i in range(8):
            dat(giai, gay(hop[i % 3] + 12*(i % 2) + 12), t0 + i*.25, .30, .5*(-1)**i)
    if t0 >= 12:
        for c, s in enumerate(pad(hop, 2, 1800)): nen[c, int(t0*SR):int(t0*SR)+len(s)] += s*.55
    if t0 >= 16:
        for t, m in ((0, hop[2]+12), (.75, hop[1]+12), (1.25, hop[2]+12)):
            dat(giai, dan(m, .5), t0 + t, .20)
don(19.5)
TACH = tach()
for i, t in enumerate(NHAN): dat(fx, TACH, t, 1.3, -.15 if i % 2 else .15)
# 20–23: bảy nốt cao dần, trống thưa
for i, (t, m) in enumerate(zip(HE, (72, 74, 76, 77, 79, 81, 83))):
    dat(giai, chuong(m), t, .40 + .018*i); dat(giai, gay(m - 12, .45), t, .42)
    dat(giai, chuong(m + 12, .4), t, .12)
    if t % .5 == 0: danh_kick(t, .6); dat(bas, bass(31, .45), t, .5)
# 23–28 (chỉ bản 45 giây): cảnh quay chi tiết, nhịp đủ lớp, nhấn ở hai lần cắt 23,0 và 25,5
if C7:
    nhip(23, 27.5, .95, True); don(27.5)
    for t0, d, goc, hop in ((23, 1.5, 33, [57,60,64]), (24.5, 1, 29, [57,60,65]), (25.5, 1.5, 36, [55,60,64]), (27, 1, 31, [55,59,62])):
        for i in range(int(d*4)): dat(bas, bass(goc + (12 if i % 4 == 3 else 0), .22), t0 + i*.25, .5)
        for c, s in enumerate(pad(hop, d, 2200)): nen[c, int(t0*SR):int(t0*SR)+len(s)] += s*.65
        for i in range(int(d*4)): dat(giai, gay(hop[i % 3] + 12*(i % 2) + 12), t0 + i*.25, .28, .5*(-1)**i)
        for t, m in ((0, hop[2]+12), (.75, hop[1]+12)): dat(giai, dan(m, .5), t0 + t, .20)
    for t0, ms in ((23, (72, 76, 81)), (25.5, (72, 76, 79))):
        for m, p in zip(ms, (-.3, .3, 0)): dat(giai, chuong(m, 1.2), t0, .22, p)
LUI = Q                             # từ đây mốc ghi theo bản 40 giây, dời đi Q
# 23–25,6: soát va chạm, nền trầm, trống thưa; 24,0 nhấn khi vòng đỏ khép
for t in (23, 24, 25): danh_kick(t, .8); dat(bas, bass(28, .95 if t < 25 else .5), t, .55)
for i in range(10): dat(trong, H, 23 + .25*i, .22, .3*(-1)**i)
for c, s in enumerate(pad([52, 55, 59], 2.6, 900)): nen[c, (23+Q)*SR:(23+Q)*SR+len(s)] += s*.7
for m, p in ((76, -.3), (77, .3)): dat(giai, chuong(m, .9), 24, .26, p)      # hai nốt sát nhau: báo va chạm
dat(trong, C, 24, .5); dat(trong, tom(120), 24, .5)
# 26–26,5 ống nắn: rải lên; 26,5 nắn xong: hợp âm sáng, nhịp trở lại
for i, m in enumerate((67, 71, 74, 79)): dat(giai, gay(m, .3, 5000), 26 + i*.125, .34, -.4 + .27*i)
nhip(26.5, 28.5, .95)
for m, p in ((72, -.4), (76, .4), (79, -.2), (84, .2)): dat(giai, chuong(m, 1.6), 26.5, .26, p)
for t0, d, goc, hop in ((26.5, .5, 36, [60,64,67]), (27, 1, 36, [60,64,67]), (28, 1, 31, [59,62,67])):
    for i in range(int(d*4)): dat(bas, bass(goc + (12 if i == 3 else 0), .22), t0 + i*.25, .5)
    for c, s in enumerate(pad(hop, d, 2400)): nen[c, int((t0+Q)*SR):int((t0+Q)*SR)+len(s)] += s*.7
    for i in range(int(d*4)): dat(giai, gay(hop[i % 3] + 12*(i % 2) + 12), t0 + i*.25, .28, .5*(-1)**i)
don(28.5)
# 29–34: cao trào đủ lớp; 34–36 giữ nhịp, bớt trống, vào nốt kết
nhip(29, 34, 1.05, True); nhip(34, 35.5, .95); don(35.5)
VONG = ((29, [57,60,65], (81, 84)), (31, [59,62,67], (83, 86)), (33, [60,64,69], (84, 88)), (31, [59,62,67], (86, 83)))
for t0 in range(29, 36):
    goc, hop, gd = VONG[(t0 - 29) % 4] if t0 < 35 else VONG[3]; k = 1 if t0 < 34 else .75
    for i in range(4): dat(bas, bass(goc + (12 if i == 3 else 0), .23), t0 + i*.25, .55*k)
    for c, s in enumerate(pad(hop, 1, 3200)): nen[c, (t0+Q)*SR:(t0+Q)*SR+len(s)] += s*.8*k
    for i in range(8): dat(giai, gay(hop[i % 3] + 12 + 12*(i % 2), .2, 5000), t0 + i*.125, .24*k, .6*(-1)**i)
    for i, m in enumerate(gd): dat(giai, dan(m, .5), t0 + i*.5, .30*k)
for i, t in enumerate((*((29.3, 29.58, 29.86, 30.15) if B else (29.4, 29.85, 30.3, 30.75)), *(31.93 + .14*i for i in range(6)))): dat(fx, TACH, t, .8, .3*(-1)**i)   # dòng bảng, lỗ chờ
# Nốt kết đúng 36,0, ngân tới 40
danh_kick(36, 1.1); dat(trong, C, 36, .5)
t = tt(4)
dat(bas, bao(np.tanh(1.2*(np.sin(2*np.pi*hz(36)*t) + .3*np.sin(4*np.pi*hz(36)*t)))*np.exp(-t/1.5), .003, .3), 36, .7)
for c, s in enumerate(pad([60, 64, 67, 72], 4, 2600)):
    nen[c, (36+Q)*SR:] += s * np.exp(-t/1.6) * .9
for m, p in ((72, -.4), (76, .4), (79, -.2), (84, .2)): dat(giai, chuong(m, 3.5), 36, .28, p)

# Nén theo trống cái cho nền và bass
duck = np.ones(N)
for k in luc_kick:
    i = int(round(k*SR)); u = tt(.3)[:N-i]
    duck[i:i+len(u)] = np.minimum(duck[i:i+len(u)], 1 - .55*np.exp(-u/.09))
nen *= duck; bas *= .3 + .7*duck
# Vang: đáp ứng nhiễu tắt dần tự tạo
def vang(x, d=1.6):
    u = tt(d); n = 2 ** int(np.ceil(np.log2(N + len(u))))
    r = []
    for c in range(2):
        ir = loc(rng.standard_normal(len(u)), 300, 6000) * np.exp(-u/.38)
        ir[:int(.012*SR)] = 0; ir /= np.sqrt((ir**2).sum())
        r.append(np.fft.irfft(np.fft.rfft(x[c], n)*np.fft.rfft(ir, n), n)[:N])
    return np.array(r)
mix = trong*.9 + bas*.8 + nen + giai + fx*.8 + vang(giai*.30 + nen*.12 + trong*.03 + fx*.08)

# Lặng tuyệt đối 25,6-26,0 (tắt mềm 30 ms trước 25,6); nhỏ dần hết ở 40
i0, i1 = (int(x*SR) for x in LANG); m = int(.03*SR)
g = np.ones(N); g[i0-m:i0] = np.cos(np.linspace(0, np.pi/2, m)); g[i0:i1] = 0
u = tt(4); g[(36+Q)*SR:] = np.where(u < 1, 1, np.cos((u-1)/3*np.pi/2)**2); g[-1] = 0
mix *= g
mix = np.array([loc(c, 32) for c in mix]); mix[:, i0:i1] = 0; mix[:, -1] = 0   # bỏ siêu trầm và lệch một chiều

# ---------- âm lượng ----------
def dinh4(x):
    """Đỉnh thật từng mẫu, lấy mẫu lại 4 lần."""
    X = np.fft.rfft(x, axis=1); Y = np.zeros((2, 2*N + 1), complex); Y[:, :X.shape[1]] = X
    return np.abs(np.fft.irfft(Y, 4*N, axis=1) * 4).reshape(2, N, 4).max(axis=(0, 2))
def han(x, tran):
    """Hạn đỉnh nhìn trước 3 ms."""
    L = int(.003*SR); g = np.minimum(1, tran / np.maximum(dinh4(x), 1e-9))
    p = np.pad(g, L, constant_values=1)
    g = np.lib.stride_tricks.sliding_window_view(p, 2*L+1).min(axis=1)
    k = np.hanning(2*L+1); k /= k.sum()
    return x * np.convolve(np.pad(g, L, mode='edge'), k, 'valid')
def ghi(x, p):
    v = (np.clip(x, -1, 1).T * 8388607).round().astype('<i4').reshape(-1, 1)
    with wave.open(str(p), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(3); w.setframerate(SR)
        w.writeframes(v.view(np.uint8).reshape(-1, 4)[:, :3].tobytes())
def do(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(p), '-af', 'ebur128=peak=true',
                        '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[1]
    return tuple(float(re.search(r, e)[1]) for r in (r'I:\s+(\S+) LUFS', r'Peak:\s+(\S+) dBFS'))

ten = 'nhac45' if C7 else 'nhac40' + B; wav, mp3 = HERE/f'{ten}.wav', HERE/f'{ten}.mp3'
mix /= np.abs(mix).max(); db = 0.
for _ in range(8):
    ra = han(np.tanh(mix * 10**(db/20) * .8) / .8, 10**(TRAN/20))
    ghi(ra, wav); I, P = do(wav)
    if abs(I - LUFS) <= .1: break
    db += LUFS - I
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(wav), '-c:a', 'libmp3lame', '-b:a', '320k', str(mp3)], check=True)
print('khuếch đại', round(db, 2), 'dB | wav', I, P, '| mp3', *do(mp3))
