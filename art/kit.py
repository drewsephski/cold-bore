"""Original Cold Bore field kit. Run from project root with blender -b -t 2 -P art/kit.py."""
import bpy, os, gzip, random
from math import sin,cos,pi
from mathutils import Vector, Euler
bpy.ops.wm.read_factory_settings(use_empty=True)
random.seed(471)
V=[]; F=[]; C=[]; W=[]; M=[]; B={}
palette={}
def xyz(p):
    x,y,z=p
    return x,-z,y
def vert(p,c,j):
    V.append(xyz(p)); W.append(j)
    C.append(tuple(((c>>i&255)/255)**2.2 for i in (16,8,0))+(1,))
def face(ids,mat):
    F.append(ids);M.append(mat)
def loft(center,rings,c,j=None,mat='nylon',n=14,angles=(0,0,0),curve=1,noise=0):
    # Contoured horizontal cross sections, bottom to top
    A=Euler(angles).to_matrix(); b=len(V)
    def shape(x):return abs(x)**curve * (-1 if x<0 else 1)
    for k,row in enumerate(rings):
        y,w,d,*arg=row
        x,z=arg[:2] if arg else (0,0)
        for i in range(n):
            a=i*2*pi/n; q=1+random.uniform(-noise,noise)
            vert(Vector(center)+A@Vector((x+shape(cos(a))*w*q,y,z+shape(sin(a))*d*q)),c,arg[2] if len(arg)>2 else j)
            if k:
                v=b+k*n+i;u=b+k*n+(i+1)%n
                face((v-n,v,u,u-n),mat)
    face(tuple(range(b,b+n)),mat)
    face(tuple(reversed(range(len(V)-n,len(V)))),mat)
def pad(p,size,c,j=None,mat='nylon',a=(0,0,0),r=.14,n=10):
    x,y,z=[s/2 for s in size]
    loft(p,[(-y,x*.84,z*.84),(-y*(1-r),x,z),(y*(1-r),x,z),(y,x*.84,z*.84)],c,j,mat,n,a,.45)
def drum(p,r,h,c,axis=0,mat='steel',n=22):
    loft(p,[(-h/2,r*.96,r*.96),(-h*.44,r,r),(h*.44,r,r),(h*.5,r*.96,r*.96)],c,None,mat,n,[(pi/2,0,0),(0,0,0),(0,0,pi/2)][axis])
def bone(name,p,parent=None):
    B[name]=(p,parent)
    return name
def finish(name):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(V,[],F);mesh.update()
    obj=bpy.data.objects.new(name,mesh);bpy.context.scene.collection.objects.link(obj)
    col=mesh.color_attributes.new(name='albedo',type='BYTE_COLOR',domain='POINT')
    for item,val in zip(col.data,C): item.color=val
    for m in dict.fromkeys(M):
        if m not in palette:
            t=bpy.data.materials.new(m);t.use_nodes=True
            palette[m]=t
        mesh.materials.append(palette[m])
    for poly,m in zip(mesh.polygons,M):
        poly.material_index=mesh.materials.find(m);poly.use_smooth=len(poly.vertices)==4
    if B:
        arm=bpy.data.armatures.new(name+'Rig'); rig=bpy.data.objects.new(name+'Rig',arm)
        bpy.context.scene.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig
        bpy.ops.object.mode_set(mode='EDIT')
        for k,(p,parent) in B.items():
            b=arm.edit_bones.new(k);b.head=xyz(p);b.tail=b.head+Vector((0,.065,0))
            if parent:b.parent=arm.edit_bones[parent]
        bpy.ops.object.mode_set(mode='OBJECT')
        for k in B:
            g=obj.vertex_groups.new(name=k)
            g.add([i for i,w in enumerate(W) if w==k],1,'REPLACE')
            for i,w in enumerate(W):
                if isinstance(w,dict) and k in w:g.add([i],w[k],'REPLACE')
        obj.parent=rig
        obj.modifiers.new('Deform','ARMATURE').object=rig
    for q in [V,F,C,W,M,B]:q.clear()
dark=0x1b2022; rubber=0x212729; iron=0x485056; edge=0x707579; tan=0x958362; cloth=0xdfddce
def slab(p,s,c=iron,a=(0,0,0),mat='steel'):pad(p,s,c,None,mat,a,n=8)
# M24 receiver, tapered composite stock, fluted barrel, scope and controls
loft((0,0,0),[(-.19,.045,.066),(-.16,.052,.078),(.02,.048,.064),(.14,.04,.053,0,-.015),(.22,.042,.051),(.28,.042,.05),(.36,.045,.05),(.68,.036,.04),(.81,.034,.036),(.84,.028,.035)],0xbdb694,None,'camo',16,(-pi/2,0,0),.57)
slab((0,.035,-.316),(.083,.075,.5),dark)
slab((0,-.087,-.085),(.069,.187,.082),rubber,(-.28,0,0),'nylon')
for y,z,w,h,d in [(-.063,-.174,.022,.013,.126),(-.04,-.219,.024,.054,.015),(-.04,-.151,.014,.044,.014)]:
    slab((0,y,z),(w,h,d))
for k in range(25):slab((0,.081,-.105-k*.019),(.087,.014,.011),iron)
for s in [-1,1]:
    for z in [-.195,-.422]:
        slab((s*.031,.122,z),(.022,.084,.059),dark)
        for off in [-.016,.016]:drum((s*.043,.11,z+off),.009,.01,edge,2,n=8)
    for k in range(9):slab((s*.039,0,-.49-k*.034),(.005,.024,.022),rubber)
for z,r,l,c in [(-.97,.021,.5,iron),(-1.16,.03,.055,dark),(-1.295,.043,.21,iron),(-1.408,.044,.024,dark),(-1.421,.027,.002,0x080808)]:
    drum((0,.019,z),r,l,c)
for i in range(9): drum((0,.019,-1.244-i*.012),.044,.003,dark)
loft((0,.16,0),[(.026,.072,.072),(.044,.079,.079),(.066,.08,.08),(.151,.079,.079),(.174,.057,.057),(.2,.042,.042),(.426,.042,.042),(.51,.081,.081),(.615,.082,.082)],0x30373b,None,'steel',48,(-pi/2,0,0))
for z,r,h,c in [(-.028,.075,.009,edge),(-.022,.072,.011,dark),(-.014,.069,.01,0x101316),(-.01,.063,.004,0x41768c),(-.061,.081,.004,edge),(-.102,.082,.046,rubber),(-.136,.081,.004,edge),(-.19,.052,.038,dark),(-.417,.052,.037,dark),(-.585,.084,.022,dark),(-.62,.085,.018,iron),(-.631,.076,.006,0x41658b)]:
    drum((0,.16,z),r,h,c,0,'glass' if c in (0x41768c,0x41658b) else 'steel',48)
for i in range(60):
    a=2*pi*i/60
    slab((.082*sin(a),.16+.082*cos(a),-.103),(.004,.006,.04),iron,(0,0,-a))
    if i%3==0:slab((.079*sin(a),.16+.079*cos(a),-.047),(.002,.003,.012 if i%6 else .021),0xdbcfa6,(0,0,-a))
for axis in [1,2]:
    for x,r,h,c in [(.051,.036,.07,iron),(.071,.047,.033,dark),(.091,.045,.006,edge),(.095,.04,.005,rubber)]:
        drum((0 if axis==1 else -x,.16+(x if axis==1 else 0),-.309),r,h,c,axis,n=32)
for i in range(36):
    a=i*pi/18
    slab((.047*sin(a),.235,-.309+.047*cos(a)),(.002,.017 if i%3==0 else .008,.002),0xeee5cf if i%3==0 else edge,(0,a,0))
finish('Scout')
slab((.075,.012,0),(.117,.016,.022),iron,(0,0,-.31))
drum((.133,-.006,0),.026,.052,dark,2)
finish('Lock')
slab((0,0,0),(.071,.125,.124),iron)
for s in [-1,1]:
    for i in range(4):slab((.036*s,0,.042-i*.028),(.006,.096,.008),dark)
slab((0,-.065,0),(.078,.012,.129),rubber)
finish('Box')
# Articulated first-person glove. Origin at wrist, fingers pointing forwards.
bone('Wrist',(0,0,0))
loft((0,0,0),[(-.066,.045,.028),(-.042,.049,.036),(.01,.052,.032),(.07,.052,.032),(.107,.047,.024)],0x585b50,'Wrist','nylon',20,(-pi/2,0,0),.65)
pad((0,.028,-.046),(.091,.019,.079),rubber,'Wrist')
for i in range(4):
    x=(i-1.5)*.024; j=bone('Digit'+str(i),(x,0,-.086),'Wrist')
    pad((x,.029,-.078),(.021,.02,.038),0x454940,j)
    length=[.099,.107,.098,.075][i]
    loft((x,0,-.084),[(0,.012,.019),(.021,.013,.017),(.042,.011,.014),(.05,.012,.016),(.065,.011,.014,0,-.012),(length,.009,.011,0,-.037),(length+.003,.004,.007,0,-.042)],0x343a36,j,'nylon',10,(-pi/2,0,0))
    for m in range(3):pad((x,.015,-.101-m*.012),(.019,.005,.007),iron,j)
bone('Thumb',(-.034,0,-.02),'Wrist')
pad((-.055,-.023,-.056),(.045,.044,.108),0x4a5045,'Thumb',a=(-.42,.31,0))
pad((-.058,-.056,-.111),(.032,.037,.068),0x303431,'Thumb',a=(-.51,-.23,0))
finish('Glove')
loft((0,0,0),[(y,.064*f,.069*f) for y,f in [(0,.81),(.03,.86),(.05,.93),(.074,.9),(.1,1.15),(.117,1.02),(.14,1.13),(.21,1.2),(.24,1.12),(.256,1.27),(.33,1.34),(.36,1.2),(.43,1.36),(.62,1.5)]],cloth,None,'camo',22,noise=.065)
drum((0,.029,0),.064,.048,rubber,1,'nylon')
pad((0,.033,.059),(.077,.045,.015),0x5a6052)
finish('Sleeve')
# Field operator. Bones use the same local frame, including the foot and wrist sockets.
bone('Hips',(0,.91,0));bone('Spine',(0,1.02,0),'Hips');bone('Head',(0,1.51,0),'Spine')
loft((0,0,0),[(.79,.17,.107),(.87,.19,.13),(.98,.17,.12),(1.08,.16,.109,0,0,{'Spine':.7,'Hips':.3}),(1.21,.18,.13,0,0,'Spine'),(1.38,.226,.136,0,0,'Spine'),(1.45,.224,.12,0,0,'Spine'),(1.51,.115,.104,0,0,'Spine')],cloth,'Hips','camo',22,noise=.042)
pad((0,1.254,-.018),(.391,.418,.312),0x4b4b3e,'Spine')
pad((0,1.28,.171),(.35,.42,.178),0x353b34,'Spine')
pad((0,1.311,.266),(.28,.264,.091),0x636456,'Spine')
pad((0,.978,0),(.397,.069,.28),rubber,'Hips')
for i in range(-2,3):
    x=i*.07
    pad((x,1.172,-.18),(.067,.172,.081),0x55554a,'Spine')
    pad((x,1.215,-.224),(.058,.063,.012),0x313731,'Spine')
    for k in range(2):pad((x,1.29+k*.037,-.18),(.062,.021,.014),tan,'Spine')
pad((0,1.386,-.179),(.124,.052,.021),rubber,'Spine')
for k in range(3):pad((0,1.37+.014*k,-.192),(.094,.006,.006),0xc8b69d,'Spine')
loft((0,0,0),[(1.44,.093,.093),(1.506,.105,.123),(1.54,.085,.128,0,-.012),(1.62,.108,.15),(1.71,.117,.134),(1.79,.1,.12),(1.837,.055,.078)],0x2e3431,'Head')
loft((0,0,0),[(1.68,.144,.173),(1.72,.15,.175),(1.78,.139,.164),(1.824,.107,.132),(1.847,.061,.073),(1.85,.019,.024)],0xc6bdb1,'Head','camo',20)
pad((0,1.648,-.127),(.248,.098,.083),dark,'Head')
pad((0,1.732,-.17),(.064,.066,.032),dark,'Head')
pad((0,1.729,-.198),(.042,.027,.044),iron,'Head')
for s,suffix in [(-1,'L'),(1,'R')]:
    pad((s*.061,1.649,-.152),(.109,.069,.056),0x6d9ca8,'Head','glass',(0,-s*.22,0))
    pad((s*.136,1.642,.006),(.061,.145,.098),rubber,'Head')
    pad((s*.152,1.657,.006),(.049,.097,.068),0x565747,'Head')
    pad((s*.134,1.41,-.143),(.055,.194,.072),0x757361,'Spine',a=(.19,0,0))
    x=s*.103
    thigh=bone('Hip'+suffix,(x,.91,0),'Hips')
    knee=bone('Knee'+suffix,(x,.49,0),thigh)
    ankle=bone('Foot'+suffix,(x,.09,0),knee)
    rings=[]
    for y,r in [(.094,.066),(.16,.071),(.205,.093),(.24,.075),(.26,.09),(.32,.088),(.41,.071),(.45,.082),(.49,.082),(.54,.085),(.6,.095),(.69,.103),(.78,.116),(.883,.107),(.933,.094)]:
        k=max(0,min(1,(y-.423)/.135))
        rings.append((y,r,r*1.18,0,0,{thigh:k,knee:1-k}))
    loft((x,0,0),rings,cloth,None,'camo',14,noise=.057)
    pad((x, .493,-.085),(.137,.172,.064),0x323732,knee)
    pad((x, .506,-.117),(.108,.113,.038),0x636150,knee)
    pad((x+s*.091,.692,0),(.077,.191,.189),0xb4b0a2,thigh,'camo')
    pad((x,.098,-.035),(.144,.162,.267),0x37382f,ankle)
    pad((x,.027,-.05),(.157,.054,.304),dark,ankle)
    pad((x,.091,-.148),(.148,.082,.108),0x282c26,ankle)
    for i in range(4):pad((x,.117+i*.014,-.127),(.084,.008,.016),tan,ankle)
    x=s*.223
    arm=bone('Shoulder'+suffix,(x,1.414,0),'Spine')
    elbow=bone('Elbow'+suffix,(x,1.101,0),arm)
    wrist=bone('Hand'+suffix,(x,.809,0),elbow)
    rings=[]
    for y,r in [(.78,.048),(.854,.056),(.934,.08),(.967,.072),(1.05,.081),(1.108,.07),(1.16,.072),(1.23,.086),(1.34,.089),(1.418,.094),(1.466,.075),(1.49,.036)]:
        k=max(0,min(1,(y-1.06)/.1))
        rings.append((y,r,r*1.04,0,0,{arm:k,elbow:1-k}))
    loft((x,0,0),rings,cloth,None,'camo',14,noise=.064)
    pad((x+s*.078,1.319,0),(.047,.131,.129),0x484b3d,arm)
    pad((x+s*.104,1.334,0),(.009,.037,.101),0xda7b3a,arm)
    pad((x,.772,0),(.108,.159,.105),0x272c29,wrist)
    for i in range(4):pad((x,.735+.022*i,-.05),(.098,.021,.027),0x44473c,wrist)
# Winter harness, insulated cowl, filtered eye shield, ear pieces, utility belt.
loft((0,0,0),[(1.434,.128,.144),(1.473,.141,.14),(1.49,.123,.132),(1.503,.142,.146),(1.517,.129,.139),(1.54,.112,.145),(1.56,.102,.15),(1.593,.1,.145),(1.616,.105,.149)],0x727364,'Head','nylon',22,noise=.058)
pad((0,1.563,-.141),(.097,.101,.062),0x303637,'Head')
for j in range(-3,4):pad((j*.011,1.568,-.172),(.005,.051,.009),0x171c1f,'Head')
pad((0,1.69,-.062),(.303,.021,.249),0x373934,'Head')
pad((0,1.791,0),(.046,.097,.26),0x313433,'Head')
pad((.167,1.288,.188),(.077,.26,.098),rubber,'Spine')
pad((.167,1.514,.193),(.009,.302,.011),dark,'Spine',a=(.11,0,-.117))
for i in range(4):pad((0,1.183+i*.059,.31),(.245,.019,.018),0x424a40,'Spine')
for s,suffix in [(-1,'L'),(1,'R')]:
    pad((s*.126,1.743,-.003),(.044,.047,.178),rubber,'Head',a=(0,0,s*.33))
    pad((s*.145,1.759,.012),(.024,.034,.11),0x585749,'Head')
    pad((s*.153,1.638,.015),(.045,.073,.11),0x31332e,'Head')
    pad((s*.06,1.669,-.177),(.096,.005,.008),0x9fbbba,'Head',a=(0,-s*.21,0))
    pad((s*.189,1.022,.035),(.089,.153,.131),0x55584a,'Hips')
    pad((s*.224,1.046,.035),(.026,.062,.117),0x333833,'Hips')
    pad((s*.17,.948,-.127),(.074,.123,.059),0x404132,'Hips')
    pad((s*.197,.74,.005),(.088,.063,.21),0x666651,'Hip'+suffix)
    pad((s*.105,.419,.007),(.158,.039,.196),0x363833,'Knee'+suffix)
    pad((s*.105,.627,.007),(.182,.039,.216),0x4f5144,'Hip'+suffix)
    for n in range(4):pad((s*.104,.48+n*.014,-.138),(.079,.006,.008),0x3c3e38,'Knee'+suffix)
    for n in range(7):pad((s*.103,.023,.073-n*.041),(.166,.042,.022),0x23241f,'Foot'+suffix)
    pad((s*.223,1.107,.061),(.153,.139,.066),0x505047,'Elbow'+suffix)
    pad((s*.223,.843,.001),(.146,.044,.137),dark,'Elbow'+suffix)
    for n in range(3):pad((s*.306,1.287+n*.017,-.006),(.02,.007,.096),0x313634,'Shoulder'+suffix)
finish('Ranger')
# Separate moving parts for the shorter weapon set.
for index,label in enumerate(['Carbine','Nine','Compact']):
    pistol=index==1;wood=index==2
    if pistol:
        slab((0,.016,-.142),(.063,.073,.286),iron)
        slab((0,.05,-.136),(.054,.011,.26),dark)
        for s in [-1,1]:
            slab((s*.019,.064,-.025),(.021,.024,.031),dark)
            slab((s*.017,.068,-.008),(.006,.006,.003),0xd7ffdc)
            for k in range(10):slab((s*.032,.014,-.018-.006*k),(.004,.052,.003),dark,(.23,0,0))
        slab((0,.065,-.26),(.008,.023,.013),dark)
        slab((0,.069,-.249),(.005,.006,.004),0xff9951)
        finish('Slide')
        slab((0,-.026,-.131),(.061,.038,.246),rubber)
        drum((0,.01,-.271),.019,.051,dark)
    else:
        slab((0,0,-.179),(.091,.112,.363),0x4c4c42 if not wood else iron)
        slab((0,.052,-.172),(.082,.032,.342),dark)
        slab((0,0,-.44),(.087,.101,.23 if wood else .381),0x93492b if wood else 0xb6b5a7,mat='nylon' if wood else 'camo')
        for s in [-1,1]:
            for i in range(6):
                slab((s*.045,.008,-.357-.034*i),(.006,.023,.023),dark)
                drum((s*.045,0,-.032-.047*i),.008,.007,edge,2,n=8)
        for i in range(23):slab((0,.071,-.019-.02*i),(.084,.01,.011),iron)
        end=-.616 if wood else -.837
        drum((0,.014,end+.134),.021,.32,dark)
        drum((0,.014,end),.034,.084,iron)
        for k in range(4):drum((0,.014,end-.008*k),.035,.003,dark)
        slab((0,.089,-.14),(.118,.034,.094),dark)
        if wood:
            drum((0,.063,-.43),.024,.22,iron)
            for s in [-1,1]:slab((s*.047,.145,-.14),(.012,.093,.061),iron)
            slab((0,.187,-.14),(.098,.014,.057),dark)
        else:
            for k in range(32):
                a=k*pi/16
                slab((.055*sin(a),.154+.055*cos(a),-.14),(.013,.014,.112),dark,(0,0,-a))
            drum((0,.217,-.14),.021,.022,iron,1)
            drum((.062,.157,-.14),.024,.031,iron,2)
    z=-.038 if pistol else -.075
    slab((0,-.116,z),(.069,.169,.081),rubber,(-.25,0,0),'nylon')
    slab((0,-.082,z-.066),(.022,.018,.091),iron)
    slab((0,-.061,z-.106),(.022,.052,.014),dark)
    finish(label)
    if pistol:
        slab((0,-.134,-.029),(.055,.153,.063),iron,(-.24,0,0))
        slab((0,-.208,-.013),(.073,.018,.086),dark)
    else:
        for k in range(12):
            t=k/11
            slab((0,-.06-.188*t,-.231-(.099 if wood else .027)*t*t),(.073,.031,.117),iron if k%3==0 else dark,(t*(.78 if wood else .21),0,0))
    finish(label+'Feed')
out=os.path.abspath('dist/kit.glb')
os.makedirs('dist',exist_ok=True)
bpy.ops.export_scene.gltf(filepath=out,export_yup=True,export_vertex_color='ACTIVE',export_animations=False,export_cameras=False,export_lights=False)
with open('assets/kit.glb.gz','wb') as f:f.write(gzip.compress(open(out,'rb').read(),mtime=0))
