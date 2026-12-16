from tiles import tasks,tile
from PIL import Image
import numpy as np
for name,left,top,w,h,k in [('roads',-80,4920,1350,1060,2),('canary',180,3300,490,260,3)]:
 canvas=Image.new('L',(w*k,h*k))
 for params in tasks:
  if (len(params)==6)!=(name=='canary'):continue
  x,y,a,b=params[:4]
  with Image.open(tile(params)) as im:
   piece=im.convert('RGBA').getchannel('A').resize((a*k,b*k),Image.Resampling.LANCZOS)
   canvas.paste(piece,((x-left)*k,(top-y-b)*k))
 broad=Image.open(tile((left,top-h if k==3 else 3920,w,260 if k==3 else 1000,k,25828 if k==3 else 25830))).convert('RGBA').getchannel('A')
 pixels=210*(np.asarray(canvas)/255)**.64
 pixels[:broad.height]+=np.asarray(broad)*.46
 Image.fromarray(pixels.clip(0,255).astype('uint8')).save('docs/'+name+'.webp',quality=90)
