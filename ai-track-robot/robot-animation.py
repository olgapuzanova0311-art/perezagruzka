import bpy,math,os
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene

def material(n,c,metal=0,rough=.3,emit=0):
 m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Metallic'].default_value=metal;b.inputs['Roughness'].default_value=rough
 if emit:b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=emit
 return m
white=material('Pearl ceramic',(.79,.85,.93),.55,.2)
white2=material('Brushed pearl',(.65,.72,.82),.7,.28)
black=material('Graphite mechanics',(.012,.025,.045),.72,.23)
visor=material('Obsidian visor',(.004,.013,.024),.8,.13)
chrome=material('Titanium precision',(.27,.36,.47),.85,.22)
blue=material('Blue optical light',(.025,.34,1),.3,.18,4)
lightblue=material('Core illumination',(.18,.67,1),.3,.22,2)

def smooth(o,mat):
 o.data.materials.append(mat)
 for p in o.data.polygons:p.use_smooth=True
 return o

def sphere(n,loc,scale,mat,parent=None):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,location=loc);o=bpy.context.object;o.name=n;o.scale=scale;smooth(o,mat)
 if parent:o.parent=parent;o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o

def cyl(n,loc,r,depth,mat,rot=(math.pi/2,0,0),parent=None):
 bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=depth,location=loc,rotation=rot);o=bpy.context.object;o.name=n
 bevel=o.modifiers.new('Machined bevel','BEVEL');bevel.width=.018;bevel.segments=3;o.modifiers.new('Normals','WEIGHTED_NORMAL');smooth(o,mat)
 if parent:o.parent=parent;o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o

def torus(n,loc,r,t,mat,rot=(math.pi/2,0,0),parent=None):
 bpy.ops.mesh.primitive_torus_add(major_segments=64,minor_segments=12,location=loc,major_radius=r,minor_radius=t,rotation=rot);o=bpy.context.object;o.name=n;smooth(o,mat)
 if parent:o.parent=parent;o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o

def bar(n,a,b,r,mat,parent=None):
 a=Vector(a);b=Vector(b);mid=(a+b)/2;o=cyl(n,mid,r,(b-a).length,mat,(0,0,0));o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
 if parent:o.parent=parent;o.matrix_parent_inverse=parent.matrix_world.inverted()
 return o
# Torso and segmented armor
sphere('Inner torso',(0,.04,1.6),(.78,.32,.82),black)
for side in (-1,1):
 o=sphere('Pectoral armor',(.34*side,-.14,1.96),(.47,.34,.48),white);o.rotation_euler.y=side*-.13
 o=sphere('Lower oblique armor',(.45*side,-.03,1.23),(.29,.32,.55),white);o.rotation_euler.y=side*.16
 sphere('Shoulder joint',(.81*side,.02,2.14),(.25,.28,.28),black)
 sphere('Shoulder cap',(.99*side,.03,2.2),(.34,.34,.38),white)
 cyl('Shoulder bearing',(.95*side,-.265,2.18),.17,.045,chrome)
 cyl('Shoulder inset',(.95*side,-.295,2.18),.115,.05,black)
 sphere('Upper arm', (1.05*side,.04,1.65),(.235,.26,.5),white)
 bar('Arm black seam',(1.05*side,-.19,1.94),(1.11*side,-.19,1.35),.025,black)
 sphere('Elbow',(1.11*side,.03,1.18),(.19,.2,.19),black)
 sphere('Forearm',(1.15*side,-.02,.82),(.23,.26,.4),white)
 torus('Collar detail',(.34*side,-.39,2.11),.025,.008,chrome)
 for z in (1.4,1.6):bar('Rib actuator',(.58*side,-.02,z),(.72*side,-.02,z+.12),.035,chrome)
# central layered dark sternum
sphere('Central sternum',(0,-.3,1.6),(.22,.16,.62),black)
for z in (1.07,1.24,1.41):
 sphere('Abdominal plate',(0,-.38,z),(.185,.11,.07),chrome)
cyl('Chest core graphite mount',(0,-.46,1.95),.235,.055,black)
cyl('Core inner face',(0,-.505,1.95),.19,.028,chrome)
torus('Blue chest ring',(0,-.527,1.95),.161,.015,blue)
cyl('Core dark glass',(0,-.54,1.95),.12,.02,visor)
torus('Small inner core',(0,-.554,1.95),.079,.007,lightblue)
# Mechanical collar and articulated neck
cyl('Collar',(0,0,2.34),.29,.13,white2,(0,0,0))
cyl('Neck central',(0,0,2.58),.115,.38,black,(0,0,0))
for side in (-1,1):
 bar('Neck piston',(.15*side,-.08,2.42),(.11*side,-.08,2.79),.04,chrome)
 bar('Neck cable',(.08*side,-.16,2.43),(.08*side,-.13,2.78),.025,black)
# Head pivot physically rotates the whole helmet
head=bpy.data.objects.new('Head yaw pivot',None);scene.collection.objects.link(head);head.location=(0,0,2.74);bpy.context.view_layer.update()
sphere('White helmet',(0,.025,3.25),(.49,.38,.62),white,head)
# visor sits across curved face, mechanical jaw beneath
sphere('Wraparound black visor',(0,-.275,3.33),(.452,.175,.225),visor,head)
sphere('White jaw armor',(0,-.245,3.02),(.31,.18,.28),white2,head)
sphere('Chin armor',(0,-.27,2.89),(.21,.12,.10),white,head)
bar('Mouth vent',(-.10,-.421,3.0),(.10,-.421,3.0),.008,black,head)
# lenses and pupil rings: technical narrow eyes rather than cartoon face
for side in (-1,1):
 cyl('Optical housing',(.19*side,-.421,3.35),.105,.026,black,parent=head)
 torus('Blue lens halo',(.19*side,-.443,3.35),.075,.011,blue,parent=head)
 cyl('Optical cyan glass',(.19*side,-.45,3.35),.053,.009,lightblue,parent=head)
 cyl('Lens pupil',(.19*side,-.459,3.35),.029,.009,visor,parent=head)
 # ear assemblies axis X
 cyl('Ear bearing',(.478*side,.025,3.26),.19,.06,black,(0,math.pi/2,0),head)
 cyl('Ear ceramic cap',(.515*side,.025,3.26),.156,.04,white2,(0,math.pi/2,0),head)
 torus('Ear blue status',(.542*side,.025,3.26),.116,.007,lightblue,(0,math.pi/2,0),head)
 cyl('Ear center',(.548*side,.025,3.26),.08,.012,chrome,(0,math.pi/2,0),head)
# subtle helmet panel seam + brow
bar('Forehead seam',(-.28,-.24,3.65),(.28,-.24,3.65),.009,chrome,head)
for side in (-1,1):
 bar('Jaw precision seam',(.29*side,-.30,3.04),(.20*side,-.34,2.91),.007,black,head)
# camera and premium studio lighting
camd=bpy.data.cameras.new('Camera');cam=bpy.data.objects.new('Camera',camd);scene.collection.objects.link(cam);cam.location=(.22,-8,3.1);target=Vector((0,-.03,2.24));cam.rotation_euler=(target-Vector(cam.location)).to_track_quat('-Z','Y').to_euler();camd.type='ORTHO';camd.ortho_scale=3.55;scene.camera=cam
world=bpy.data.worlds.new('Studio');world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(.72,.8,1,1);world.node_tree.nodes['Background'].inputs[1].default_value=.45;scene.world=world
for name,loc,power,size,col in [('Soft key',(-3,-4,6),600,4,(1,.97,.92)),('Blue fill',(3,-2,4),350,3,(.62,.78,1)),('Rim',(0,3,5),850,3,(.65,.78,1))]:
 ld=bpy.data.lights.new(name,'AREA');ld.energy=power;ld.size=size;ld.color=col;o=bpy.data.objects.new(name,ld);scene.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,2.3))-o.location).to_track_quat('-Z','Y').to_euler()
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=12;scene.cycles.use_denoising=False;scene.cycles.max_bounces=3
scene.render.resolution_x=480;scene.render.resolution_y=600;scene.render.resolution_percentage=100;scene.render.film_transparent=True;scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.view_settings.view_transform='AgX'
os.makedirs('/tmp/premium-robot-turn',exist_ok=True)
for f in range(72):
 head.rotation_euler.z=math.sin(f/72*math.tau)*.34
 head.rotation_euler.x=math.sin(f/72*math.tau)*.025
 bpy.context.view_layer.update();scene.render.filepath=f'/tmp/premium-robot-turn/{f:04d}.png';bpy.ops.render.render(write_still=True)
 if f==0 and os.environ.get('ROBOT_PREVIEW')=='1':break
bpy.ops.wm.save_as_mainfile(filepath='/tmp/premium-robot-turn.blend')
