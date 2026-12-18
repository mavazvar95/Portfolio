from pathlib import Path
import random,math,json,base64,re
from html import escape as esc
from content import *
from professional import write_professional_page
from localize import language_links, language_metadata, localize, translate
src=Path('src')
def read(f):return (src/f).read_text()
def url(f,mime):return 'data:'+mime+';base64,'+base64.b64encode((Path('docs')/f).read_bytes()).decode()
logo=read('logo.svg')
orange='#ff6026'
def art(kind):
 r=random.Random(123)
 a='<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
 def dot(x,y,r,c):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
 if kind=='route':
  coords=json.loads(read('spain.json'))['routes'][0]['250']
  a+='<image href="@@relief" x="0" y="-120" width="640" height="542.37"/>'
  pts=' '.join(f'{(x+80)*.542:.1f},{y*.542-120:.1f}' for x,y in coords['path'])
  a+=f'<polyline points="{pts}" stroke="{orange}" stroke-width="4" fill="none"/>'
  for x,y,*_ in coords['stops']:a+=dot(round((x+80)*.542),round(y*.542-120),6,'white')+dot(round((x+80)*.542),round(y*.542-120),3,orange)
 elif kind=='schematic':
  for k in range(55):
   pts=' '.join(f'{x},{round(160+math.sin(x/110)*77+math.cos(x/60+k*.042)*48+(k-25)*8)}' for x in range(-10,660,10))
   a+=f'<polyline points="{pts}" stroke="#747774" stroke-width=".7" fill="none"/>'
  a+=f'<path d="M0 320L120 245 215 260 296 151 410 108 495 132 640 30" stroke="{orange}" stroke-width="6" fill="none"/>'
  for x,y in [(120,245),(215,260),(296,151),(410,108),(495,132)]:a+=dot(x,y,10,'white')+dot(x,y,5,orange)
 elif kind=='blocks':
  a+='<rect width="640" height="360" fill="#dbdad2"/><g transform="rotate(-32 320 180)">'
  for x in range(-40,710,80):
   for y in range(-220,610,80):
    z=r.randrange(9,24);fill=orange if x==280 and y==100 else '#262725'
    a+=f'<path transform="translate({x} {y})" fill="{fill}" fill-rule="evenodd" d="M10 0H60L70 10V60L60 70H10L0 60V10Z M{z} {z}H{70-z}V{70-z}H{z}Z"/>'
  a+='</g>'
 elif kind=='arcs':
  for k in range(95):a+=f'<path fill="none" stroke="{orange if k%4==0 else "#deded9"}" opacity=".6" d="M{r.randrange(-90,300)} 380 Q{r.randrange(180,500)} {-r.randrange(300)} {r.randrange(380,780)} 380"/>'
 elif kind=='sun':
  a+='<rect width="640" height="360" fill="#e7e4dc"/>'+dot(410,120,87,orange)
  for x in range(0,660,27):
   h=r.randrange(45,235) if x<290 else r.randrange(45,160)
   a+=f'<path d="M{x} 360v-{h}l22 -10V360" fill="#303232"/><path d="M{x+22} {350-h}l6 4V360h-6" fill="#888"/>'
 elif kind=='dots':
  for i in range(360):
   x=r.randrange(640);y=r.randrange(360)
   a+=dot(x,y,3,orange if x+y+r.gauss(0,48)>490 else '#ccc')
  a+='<path d="M490 0L130 360" stroke="white" stroke-dasharray="6 6"/>'
 else:
  for i in range(18):
   for k in range(11):a+=f'<rect x="{k*57+10}" y="{i*21}" width="{r.randrange(10,55)}" height="10" fill="{r.choice([orange,"#999","#eee","#555"])}"/>'
 return a+'</svg>'
def card(i, data, language):
 cat, title, desc, tech, href, kind, _ = data
 cat, title, desc, tech = (esc(translate(value, language)) for value in (cat, title, desc, tech))
 art_label = translate('Open {title}', language).format(title=title)
 notes_label = translate('Project notes for {title}', language).format(title=title)
 notes_text = esc(translate('Project notes', language))
 action = project_action(href, language)
 return f'''<article data-group="{cat}"><a class="art" href="{esc(href)}" aria-label="{art_label}">{art(kind)}</a><div class="project-meta"><strong>{cat}</strong> · {tech}</div><h3>{title}</h3><p>{desc}</p><div class="caseRow"><button class="caseOpen" data-open="{i}" aria-label="{notes_label}">{notes_text}</button><a class="text" href="{esc(href)}">{action} ↗</a></div></article>'''

def project_action(href, language):
 return esc(translate('Open notebook' if 'ipynb' in href else 'Open project', language))

def panel(i, discipline, language):
 title, question, body, tools, linked, project = discipline
 title, question, body, tools = (esc(translate(value, language)) for value in (title, question, body, tools))
 buttons = ''.join(f'<button data-link="{j}">{esc(translate(disciplines[j][0], language))}</button>' for j in linked)
 caption = esc(translate('Connects with', language))
 evidence = esc(translate(projects[project][1], language))
 return f'''<div class="skill" tabindex="-1"><div class="micro accent">0{i+1} / {title}</div><h3>{question}</h3><p>{body}</p><p class="tools">{tools}</p><div class="linked"><span class="micro">{caption}</span>{buttons}</div><button class="evidence" data-open="{project}">{evidence}</button></div>'''

def case(i, project, language):
 cat, title, desc, tech, href, _, detail = project
 fallback = (desc, detail, 'See project documentation for limitations.')
 question, method, limit = notes[i] if i < len(notes) else fallback
 summary = 'What I practised' if 'ipynb' in href else 'What the project shows'
 cat, title, tech, question, method, summary, detail, scope, limit = (
  esc(translate(value, language)) for value in (cat, title, tech, question, method, summary, detail, 'Scope', limit)
 )
 return f'''<div class="caseBody" hidden><h2 id="caseTitle{i}">{title}</h2><div class="art"></div><div class="micro">{cat} / {tech}</div><h3>{question}</h3><p>{method}</p><h3>{summary}</h3><p>{detail}</p><h3>{scope}</h3><p>{limit}</p><a class="button" href="{esc(href)}">{project_action(href, language)} ↗</a></div>'''

def render_aimsun_work(language):
 label = esc(translate('All professional projects ↗', language))
 return f'''<div class="aimsun-work">
 <a href="professional-projects.html#brighton-hove">Brighton &amp; Hove</a>
 <a href="professional-projects.html#wiesbaden">Wiesbaden</a>
 <a href="professional-projects.html#twin-cat">Twin.Cat</a>
 <a class="all-professional" href="professional-projects.html">{label}</a>
 </div>'''

def render_job(index, job, language):
 date, employer, role, description = (esc(translate(value, language)) for value in job)
 expanded = ' open' if index == 0 else ''
 work = render_aimsun_work(language) if employer == 'Aimsun' else ''
 return f'''<details{expanded}><summary><span class="when">{date}</span><b>{employer}</b>
 <small>{role}</small></summary><p>{description}</p>{work}</details>'''

trips=json.loads(read('legs.json'))
tags=['All']+list(dict.fromkeys(p[0] for p in projects))
Path('docs/commute.py').write_text(read('commute.py'))
from commute import commute
scenarios=[[commute(wait,rain) for wait in range(16)] for rain in [False,True]]
media = {
 'source': ('commute.py', 'text/plain'),
 'italic': ('italic.woff', 'font/woff'),
 'roads': ('roads.webp', 'image/webp'),
 'canary': ('canary.webp', 'image/webp'),
 'relief': ('relief.webp', 'image/webp'),
 'sans': ('manrope.woff2', 'font/woff2'),
 'mono': ('mono.woff2', 'font/woff2'),
}
styles = '\n'.join(read(name) for name in ('style.css', 'journey.css', 'expertise.css', 'waves.css', 'language.css'))
scripts = ('ui.js', 'city.js', 'journey.js', 'expertise.js', 'waves.js', 'traffic-flow.js', 'language.js')
arrow='<svg width="14" height="14" aria-hidden="true" viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M2 14L14 2M3 2H14V13"/></svg>'

def render_home(language, standalone=False):
 def copy(text):
  return esc(translate(text, language))

 def leg_distance(value):
  number = f'{value:.1f}'
  return number.replace('.', ',') if language == 'es' else number

 assets = '../' if language == 'es' else ''
 data = dict(
  language=language,
  languageLinks=language_links(language, '', standalone),
  languageMetadata=language_metadata(language, ''),
  scenarios=json.dumps(scenarios),
  journey=localize(read('journey.html'), language),
  geo=read('spain.json'),
  icon='data:image/svg+xml;base64,' + base64.b64encode(read('icono.svg').encode()).decode(),
  logo=logo, linkedin=linkedin, github=github, gallery=gallery, atlas=projects[0][4],
  expertise=localize(read('expertise.html'), language),
  styles=styles,
  script='\n;'.join(localize(read(name), language) for name in scripts),
  trips=json.dumps(trips),
  workCount=str(len(projects)),
  filters=''.join(f'<button type="button" aria-controls="work-projects" aria-pressed="{str(i == 0).lower()}">{copy(tag)}</button>' for i, tag in enumerate(tags)),
  projects=''.join(card(i, project, language) for i, project in enumerate(projects)),
  modes=''.join(f'<button data-disciplinary="{i}" aria-pressed="{str(not i).lower()}"><span>0{i+1}</span>{copy(discipline[0])}</button>' for i, discipline in enumerate(disciplines)),
  panels=''.join(panel(i, discipline, language) for i, discipline in enumerate(disciplines)),
  cases=''.join(case(i, project, language) for i, project in enumerate(projects)),
  jobs=''.join(render_job(i, job, language) for i, job in enumerate(jobs)),
  chart=''.join(f'<div class="bar {"longest" if v == max(trips["250"]) else ""}"><span>0{i+1}</span><i style="width:{v/3.5}%"></i><span>{leg_distance(v)} km</span></div>' for i, v in enumerate(trips['250'])),
 )
 data.update({key: url(filename, mime) if standalone else assets + filename for key, (filename, mime) in media.items()})
 page = localize(read('page.html'), language)
 for _ in range(3):
  page = re.sub(r'@@(\w+)', lambda match: data[match[1]], page)
 if standalone:
  page = page.replace('href="professional-projects.html', 'href="docs/professional-projects.html')
 return page.replace('↗', arrow)

for language, output in [('en', Path('docs')), ('es', Path('docs/es'))]:
 output.mkdir(exist_ok=True)
 (output / 'index.html').write_text(render_home(language))
 write_professional_page(language, output)

preview = render_home('en', standalone=True)
licenses = ''.join(Path('docs', f'OFL-{font}.txt').read_text() for font in ['IBM', 'Manrope', 'Newsreader'])
Path('preview.html').write_text(preview + '<!--' + licenses + '-->')
Path('disciplines.html').write_text(preview.replace('</body>', "<script>document.fonts.ready.then(()=>document.getElementById('expertise').scrollIntoView({behavior:'instant'}))</script></body>") + '<!--' + licenses + '-->')
