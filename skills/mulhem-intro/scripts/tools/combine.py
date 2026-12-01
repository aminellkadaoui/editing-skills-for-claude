"""foreground matte = moving matte (person/chair/mic) + static table/glass/mic-stand shapes per camera angle"""
import sys, subprocess, numpy as np, cv2
fg, out, ff = sys.argv[1], sys.argv[2], sys.argv[3]
W, H, FPS = 1920, 1080, 25
P = lambda *pts: np.array(pts, np.int32)
SHAPES = {
 "A": [P([0,905],[480,930],[960,975],[1300,1000],[1920,1010],[1920,1080],[0,1080]),        # table
       P([270,780],[450,780],[450,1015],[270,1015]),                                        # glass
       P([760,665],[830,650],[940,720],[1000,700],[1010,780],[840,740],[835,990],[1045,1000],[1045,1080],[735,1080],[760,990])],  # mic stand
 "B": [P([700,1080],[700,1030],[960,935],[1300,925],[1400,760],[1650,725],[1650,900],[1920,880],[1920,1080]),  # table + notebook + tablet
       P([1040,690],[1140,690],[1150,1000],[1185,1000],[1185,1080],[900,1080],[900,1000],[1090,995],[1095,760],[1040,760])],  # mic stand
 "C": [P([0,960],[820,1015],[1300,1080],[0,1080]),
       P([400,815],[560,815],[560,1025],[400,1025]),
       P([715,730],[960,700],[1000,810],[800,760],[800,1080],[730,1080],[735,760])],
}
SEG = [(0,14.24,"A"),(14.24,25.72,"B"),(26.56,40.92,"A"),(42.6,50.56,"B"),(52.48,99,"C")]
static = {}
for k, polys in SHAPES.items():
    m = np.zeros((H, W), np.uint8)
    for p in polys: cv2.fillPoly(m, [p], 255)
    static[k] = cv2.GaussianBlur(m, (0, 0), 2)
dec = subprocess.Popen([ff, "-v", "error", "-i", fg, "-f", "rawvideo", "-pix_fmt", "gray", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen([ff, "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray", "-s", "%dx%d" % (W, H), "-r", str(FPS),
                        "-i", "-", "-c:v", "libx264", "-crf", "12", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
n = 0
while True:
    b = dec.stdout.read(W * H)
    if len(b) < W * H: break
    f = np.frombuffer(b, np.uint8).reshape(H, W)
    t = n / FPS; ang = None
    for a, e, k in SEG:
        if a <= t < e: ang = k
    if ang: f = np.maximum(f, static[ang])
    else: f = np.zeros_like(f)
    enc.stdin.write(f.tobytes()); n += 1
enc.stdin.close(); enc.wait(); print("done", n)
