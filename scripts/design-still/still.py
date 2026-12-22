# 한 벌 정물 — blender -b --factory-startup -P still.py -- <out폴더> <가로> <세로> <샘플> <팔레트,..> [카메라]
import bpy, bmesh, math, sys, os
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index("--") + 1:]
OUT, W, H, S, PALS = os.path.abspath(a[0]), int(a[1]), int(a[2]), int(a[3]), a[4].split(","); CAM = a[5] if len(a) > 5 else "wide"
HERE = os.path.dirname(os.path.abspath(__file__)); ART = os.path.join(HERE, "art")
TYV = r"C:\Users\user\Desktop\시스템-외부보관\1-웹앱\public-id-web\public\tyvek-tile.webp"
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc = bpy.context.scene; col = sc.collection
swaps = []  # (image node, 이름)

def lin(h): 
    v = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v] + [1]
def mat(name, color=None, art=None, rough=.5, bump=0, bscale=8, noise=0, nscale=900, spec=.4, emit=0, metal=0, back=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links
    p = n["Principled BSDF"]; p.inputs["Roughness"].default_value = rough; p.inputs["Specular IOR Level"].default_value = spec; p.inputs["Metallic"].default_value = metal
    if color: p.inputs["Base Color"].default_value = lin(color)
    if art:
        t = n.new("ShaderNodeTexImage"); t.interpolation = "Cubic"; t.extension = "EXTEND"; swaps.append((t, art))
        src = t.outputs["Color"]
        if back:
            g = n.new("ShaderNodeNewGeometry"); mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; l.new(g.outputs["Backfacing"], mx.inputs["Factor"]); l.new(src, mx.inputs[6]); mx.inputs[7].default_value = lin(back); src = mx.outputs[2]
        l.new(src, p.inputs["Base Color"])
        if emit: l.new(src, p.inputs["Emission Color"]); p.inputs["Emission Strength"].default_value = emit
    if bump or noise:
        b = n.new("ShaderNodeBump"); b.inputs["Distance"].default_value = .002; co = n.new("ShaderNodeTexCoord")
        if bump:
            t = n.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(TYV, check_existing=True); t.image.colorspace_settings.name = "Non-Color"
            mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (bscale,) * 3; l.new(co.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], t.inputs[0]); t.projection = "BOX"; t.projection_blend = .3
            l.new(t.outputs[0], b.inputs["Height"]); b.inputs["Strength"].default_value = bump
        else:
            t = n.new("ShaderNodeTexNoise"); t.inputs["Scale"].default_value = nscale; l.new(co.outputs["Object"], t.inputs["Vector"]); l.new(t.outputs[0], b.inputs["Height"]); b.inputs["Strength"].default_value = noise
        l.new(b.outputs[0], p.inputs["Normal"])
    return m
def add(name, me, m, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, me); col.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(r) for r in rot]
    for x in (m if isinstance(m, list) else [m]): me.materials.append(x)
    return o
def sheet(name, w, h, m, fn=None, nx=60, ny=60, mask=None, **k):
    """가로 w·세로 h 판. fn(x,y)->(x,y,z)로 휜다. mask가 참인 칸만 남긴다"""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); V = {}
    for j in range(ny + 1):
        for i in range(nx + 1):
            x, y = (i / nx - .5) * w, (j / ny - .5) * h
            V[i, j] = (bm.verts.new(fn(x, y) if fn else (x, y, 0)), i / nx, j / ny, x, y)
    for j in range(ny):
        for i in range(nx):
            c = [V[i, j], V[i + 1, j], V[i + 1, j + 1], V[i, j + 1]]
            f = bm.faces.new([q[0] for q in c]); f.smooth = True
            for lp, q in zip(f.loops, c): lp[uv].uv = (q[1], q[2])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return add(name, me, m, **k)
def disc(name, r, m, fn, rings=48, seg=160, **k):
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); P = [[(0, 0)]] + [[(r * i / rings * math.cos(2 * math.pi * s / seg), r * i / rings * math.sin(2 * math.pi * s / seg)) for s in range(seg)] for i in range(1, rings + 1)]
    V = [[(bm.verts.new(fn(x, y)), x, y) for x, y in ring] for ring in P]
    def face(q):
        f = bm.faces.new([v[0] for v in q]); f.smooth = True
        for lp, v in zip(f.loops, q): lp[uv].uv = (v[1] / (2 * r) + .5, v[2] / (2 * r) + .5)
    for s in range(seg):
        t = (s + 1) % seg; face([V[0][0], V[1][s], V[1][t]])
        for i in range(1, rings): face([V[i][s], V[i + 1][s], V[i + 1][t], V[i][t]])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return add(name, me, m, **k)
def curl(nx, ny, d0, R, lift=0):
    """n 방향으로 d0를 넘은 곳을 반지름 R로 말아 올린다"""
    L = math.hypot(nx, ny); nx, ny = nx / L, ny / L
    def f(x, y):
        d = x * nx + y * ny
        if d <= d0: return (x, y, lift)
        t = (d - d0) / R; nd = d0 + R * math.sin(t); z = R * (1 - math.cos(t))
        return (x + (nd - d) * nx, y + (nd - d) * ny, lift + z)
    return f
def box(name, w, d, h, m, r=.002, **k):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, d, h), verts=bm.verts); bmesh.ops.translate(bm, vec=(0, 0, h / 2), verts=bm.verts)
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=4, profile=.5, affect="EDGES"); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    o = add(name, me, m, **k); return o
def rbox(name, w, h, t, r, m, **k):
    """모서리 둥근 판(휴대폰)"""
    bm = bmesh.new(); vs = []
    for cx, cy, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
        for i in range(13): q = math.radians(a0 + i * 7.5); vs.append(bm.verts.new((cx + r * math.cos(q), cy + r * math.sin(q), 0)))
    f = bm.faces.new(vs); e = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(0, 0, t), verts=[v for v in e["geom"] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); uv = bm.loops.layers.uv.new()
    for fc in bm.faces:
        for lp in fc.loops: lp[uv].uv = (lp.vert.co.x / w + .5, lp.vert.co.y / h + .5)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); return add(name, me, m, **k)
def parent(kids, loc, rot):
    e = bpy.data.objects.new("g", None); col.objects.link(e)
    for k in kids: k.parent = e
    e.location = loc; e.rotation_euler = [math.radians(r) for r in rot]; return e

# ── 바탕: 바닥에서 벽으로 이어지는 종이
paper = mat("paper", "#EFEFEC", rough=.85, bump=.42, bscale=2.6, spec=.2)
YW, R = .62, .16
prof = [(-3.2, 0), (YW - R, 0)] + [(YW - R + R * math.sin(t * math.pi / 24), R - R * math.cos(t * math.pi / 24)) for t in range(1, 13)] + [(YW, 3.0)]
bm = bmesh.new(); L = [bm.verts.new((-4, y, z)) for y, z in prof]; Q = [bm.verts.new((4.5, y, z)) for y, z in prof]
for i in range(len(prof) - 1): f = bm.faces.new([L[i], Q[i], Q[i + 1], L[i + 1]]); f.smooth = True
me = bpy.data.meshes.new("sweep"); bm.to_mesh(me); bm.free(); add("sweep", me, paper)

white = mat("white", "#F7F7F5", rough=.5); edge = mat("edge", "#E9E9E6", rough=.7); steel = mat("steel", "#C9CDD0", rough=.28, metal=1)
# ── 배너(타이벡, 탁상용 거치대)
bw, bh = .222, .5106
ban = sheet("banner", bw, bh, mat("m-banner", art="banner", rough=.62, bump=.5, bscale=5, back="#F4F4F2"), fn=lambda x, y: (x, y, .0035 * math.sin(x * 21 + y * 5) + .002 * math.sin(y * 17)), nx=80, ny=160)
def rod(l, r=.0032):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=l, vertices=24); o = bpy.context.object; o.data.materials.append(steel); 
    for p in o.data.polygons: p.use_smooth = True
    return o
top = rod(bw + .02); top.rotation_euler = (0, math.pi / 2, 0); top.location = (0, bh / 2, 0); bot = rod(bw + .02); bot.rotation_euler = (0, math.pi / 2, 0); bot.location = (0, -bh / 2, 0)
pole = rod(bh + .02, .004); pole.rotation_euler = (math.pi / 2, 0, 0); pole.location = (0, 0, -.012)
parent([ban, top, bot, pole], (.345, .36, bh / 2 + .022), (85, 0, -5))
box("base", .17, .1, .012, steel, r=.004, loc=(.346, .372, 0), rot=(0, 0, -5))
# ── 벽 안내판
sg = rbox("sign", .30, .155, .009, .006, [mat("m-sign", art="sign", rough=.42)])
parent([sg], (.735, YW - .016, .405), (90, 0, 0))
# ── 직물시트 두루마리: 말린 부분 + 앞으로 풀린 부분
fw = .27; rr = .036; FL, DR = .20, .085
def spiral(tt):  # 바닥에 깔린 끝 → 비스듬히 올라 → 두루마리 위를 넘어 감긴다(인쇄면이 바깥)
    s = tt * (FL + DR + 2 * math.pi * rr * 2.6)
    if s < FL: return (-DR - FL + s, .0012 + .012 * max(0, 1 - s / .05) ** 2)
    if s < FL + DR:
        q = (s - FL) / DR; return (-DR + DR * q, .0012 + 2 * rr * q * q * (3 - 2 * q))
    th = (s - FL - DR) / rr; rad = rr - .0011 * th / (2 * math.pi) * 1.4
    return (rad * math.sin(th), rr + .0012 + rad * math.cos(th))
bm = bmesh.new(); uv = bm.loops.layers.uv.new(); N = 360; row = []
for i in range(N + 1):
    y, z = spiral(i / N); row.append((bm.verts.new((-fw / 2, y, z)), bm.verts.new((fw / 2, y, z)), i / N))
for i in range(N):
    p, q = row[i], row[i + 1]; f = bm.faces.new([p[0], p[1], q[1], q[0]]); f.smooth = True
    for lp, (u, v) in zip(f.loops, ((0, p[2] * 1.05), (1, p[2] * 1.05), (1, q[2] * 1.05), (0, q[2] * 1.05))): lp[uv].uv = (u, v)
me = bpy.data.meshes.new("roll"); bm.to_mesh(me); bm.free()
add("roll", me, mat("m-fabric", art="fabric", rough=.88, noise=.35, nscale=1500, spec=.15, back="#F3F2EE"), loc=(.745, .37, 0), rot=(0, 0, 9))
# ── 제안서 두 권
A4 = (.21, .297)
def book(name, m, t, loc, rz, fn):
    box(name + "-b", A4[0] - .001, A4[1] - .001, t, edge, r=.0006, loc=loc, rot=(0, 0, rz))
    return sheet(name, *A4, m, fn=fn, loc=(loc[0], loc[1], loc[2] + t + .0004), rot=(0, 0, rz))
book("inside", mat("m-inside", art="inside", rough=.5), .004, (.475, .035, 0), -12, None)
book("cover", mat("m-cover", art="cover", rough=.34, spec=.5, back="#FFFFFF"), .007, (.30, -.01, .0045), 8, curl(1, -.75, .118, .11))
# ── 명함
def cards(n, m, loc, rz, jitter=.7):
    for i in range(n):
        q = rz + math.sin(i * 2.3) * jitter
        box(f"card{loc[0]}{i}", .09, .05, .00052, white, r=.0001, loc=(loc[0] + .0004 * math.sin(i * 3.1), loc[1] + .0004 * math.cos(i * 1.7), loc[2] + i * .00054), rot=(0, 0, q))
    sheet(f"cardtop{loc[0]}", .09, .05, m, nx=2, ny=2, loc=(loc[0], loc[1], loc[2] + n * .00054 + .0002), rot=(0, 0, rz + math.sin((n - 1) * 2.3) * jitter))
cb = mat("m-cardb", art="cardb", rough=.42); cf = mat("m-cardf", art="cardf", rough=.42)
cards(30, cb, (.075, -.085, 0), 24); cards(1, cf, (.135, -.16, 0), -7)
# ── 휴대폰: 비스듬히 선 받침
ph = rbox("phone", .0745, .1545, .008, .0115, mat("m-body", "#16191C", rough=.25, metal=.6)); scr = rbox("screen", .0695, .1448, .0004, .0085, mat("m-screen", art="phone", rough=.12, emit=.55, spec=.5), loc=(0, 0, .0079))
parent([ph, scr], (.10, .13, .083), (74, 0, 12)); box("stand", .05, .05, .055, white, r=.004, loc=(.103, .172, 0), rot=(0, 0, 12))
# ── 바닥 표시(원형) — 한쪽 끝이 들려 있다
disc("floor", .125, mat("m-floor", art="floor", rough=.6, noise=.5, nscale=1100, spec=.3, back="#F2F0EA"), curl(.9, -.45, .1, .05, .0008), loc=(.695, -.085, 0), rot=(0, 0, 10))

# ── 빛: 아치 창으로 드는 해 + 넓은 하늘빛
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = lin("#EAF0F6"); w.node_tree.nodes["Background"].inputs[1].default_value = .68
sd = bpy.data.lights.new("sun", "SUN"); sd.energy = 2.35; sd.angle = math.radians(1.3); sd.color = (1, .955, .89); so = bpy.data.objects.new("sun", sd); col.objects.link(so)
dirv = Vector((.46, .70, -.60)).normalized(); so.rotation_euler = dirv.to_track_quat("-Z", "Y").to_euler()
# 아치 구멍 뚫린 판
bm = bmesh.new(); aw, ah = .50, .62; big = 6
hole = [(-aw, -ah * 1.6)] + [(-aw * math.cos(math.pi * i / 40), ah * .1 + aw * math.sin(math.pi * i / 40)) for i in range(41)] + [(aw, -ah * 1.6)]
outer = [(-big, -big), (-big, big), (big, big), (big, -big)]
ov = [bm.verts.new((x, y, 0)) for x, y in outer]; hv = [bm.verts.new((x, y, 0)) for x, y in hole]
es = [bm.edges.new((v[i], v[(i + 1) % len(v)])) for v in (ov, hv) for i in range(len(v))]
bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=es)
for f in [f for f in bm.faces if (lambda c: abs(c.x) < aw and -ah * 1.6 < c.y and (c.y < ah * .1 or (c.x ** 2 + (c.y - ah * .1) ** 2) < aw ** 2))(f.calc_center_median())]: bm.faces.remove(f)
for x in (0,):  # 창살 하나
    v = [bm.verts.new(c) for c in ((x - .014, -ah * 1.6, 0), (x + .014, -ah * 1.6, 0), (x + .014, aw + .1, 0), (x - .014, aw + .1, 0))]; bm.faces.new(v)
me = bpy.data.meshes.new("gobo"); bm.to_mesh(me); bm.free(); gb = add("gobo", me, mat("black", "#080808")); aim = Vector((.38, .20, .125))
gb.location = aim - dirv * 2.6; gb.rotation_euler = dirv.to_track_quat("-Z", "Y").to_euler()
for at in ("visible_camera", "visible_diffuse", "visible_glossy", "visible_transmission"): setattr(gb, at, False)
def area(loc, tgt, size, e, c=(1, 1, 1)):
    d = bpy.data.lights.new("a", "AREA"); d.size = size; d.energy = e; d.color = c; o = bpy.data.objects.new("a", d); col.objects.link(o); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
area((-1.7, -1.3, 1.9), (.4, .1, .1), 1.8, 20, (.97, .985, 1)); area((2.2, -.9, 1.2), (.6, .1, .15), 1.4, 5)
# ── 카메라
cd = bpy.data.cameras.new("c"); co = bpy.data.objects.new("c", cd); col.objects.link(co); sc.camera = co; cd.sensor_width = 36
loc, tgt, lens = {"wide": ((.06, -2.35, 1.16), (.045, .16, .176), 58), "near": ((-.02, -1.75, 1.02), (.36, .10, .135), 52)}[CAM]
co.location = loc; co.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); cd.lens = lens
cd.dof.use_dof = True; cd.dof.focus_distance = (Vector((.38, -.02, .05)) - Vector(loc)).length; cd.dof.aperture_fstop = 9
# ── 렌더
sc.render.engine = "CYCLES"; pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "OPTIX"; pr.get_devices()
for d in pr.devices: d.use = d.type != "CPU"
cy = sc.cycles; cy.device = "GPU"; cy.samples = S; cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"; cy.sample_clamp_indirect = 6; cy.max_bounces = 8
sc.render.resolution_x, sc.render.resolution_y = W, H; sc.view_settings.view_transform = "Khronos PBR Neutral"; sc.view_settings.exposure = 0; sc.render.image_settings.file_format = "PNG"
sc.render.use_persistent_data = True
for k in PALS:
    for t, n in swaps: t.image = bpy.data.images.load(os.path.join(ART, f"{k}-{n}.png"), check_existing=True)
    sc.render.filepath = os.path.join(OUT, f"{CAM}-{k}.png"); bpy.ops.render.render(write_still=True); print("@@", k)
