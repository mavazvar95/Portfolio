from ignmap import get
from concurrent.futures import ThreadPoolExecutor
def tile(params):
 for i in range(3):
  try:return get(*params,style='TN.RoadTransportNetwork.RoadLink.Default')
  except Exception as e: print(e)
tasks=[(x,y,270,265,14) for y in range(3860,4920,265) for x in range(-80,1270,270) if x<1000 or y in (4125,4390)]+[(180,3040,245,260,14,25828),(425,3040,245,260,14,25828)]
if __name__=='__main__':list(ThreadPoolExecutor(3).map(tile,tasks))
