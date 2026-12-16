from urllib.request import urlopen
from urllib.parse import urlencode
from pathlib import Path
def get(x,y,w,h,k=2,crs=25830,style='carreteras'):
 cache=Path('map-cache');cache.mkdir(exist_ok=True)
 f=cache/Path(f'roads-{x}-{y}-{w}-{h}-{k}-{style}.png')
 if f.exists():return f
 q=dict(SERVICE='WMS',VERSION='1.3.0',REQUEST='GetMap',LAYERS='TN.RoadTransportNetwork.RoadLink',STYLES=style,CRS='EPSG:'+str(crs),BBOX=','.join(str(v*1000) for v in [x,y,x+w,y+h]),WIDTH=w*k,HEIGHT=h*k,FORMAT='image/png',TRANSPARENT='TRUE')
 data=urlopen('https://servicios.idee.es/wms-inspire/transportes?'+urlencode(q),timeout=55).read()
 if not data.startswith(b'\x89PNG'):raise ValueError(data[:420])
 print(f,len(data),flush=True);f.write_bytes(data);return f
