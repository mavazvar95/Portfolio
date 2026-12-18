from html import escape
from pathlib import Path

from content import aimsun_work


def aimsun_case(index, slug, location):
    title, role, description, source_label, href = aimsun_work[index]
    return slug, title, 'Aimsun · ' + location, role, description, (source_label, href)


# Slug, title, employer or location, role, contribution, optional public source.
GROUPS = [
    ('modelling', 'Modelling & simulation', [
        aimsun_case(0, 'brighton-hove', 'United Kingdom'),
        aimsun_case(2, 'twin-cat', 'Barcelona, Spain'),
    ]),
    ('operations', 'Live traffic operations', [
        aimsun_case(1, 'wiesbaden', 'Germany'),
        ('zagreb', 'Zagreb', 'Aimsun · Croatia', 'Real-time traffic monitoring',
         'I helped implement real-time traffic monitoring to support signal operations and congestion management.',
         ('Local coverage of Zagreb traffic operations (context)', 'https://www.croatiaweek.com/zagreb-launches-modern-traffic-management-centre-to-ease-congestion-and-speed-up-public-transport/')),
    ]),
    ('analytics', 'Data platforms & forecasting', [
        ('abu-dhabi', 'Fusion Engine · Abu Dhabi', 'Aimsun · United Arab Emirates', 'Analytics project lead',
         'I led the design and implementation of a centralised mobility data platform. The work brought together operational KPIs, Parquet datasets, traffic forecasts and automated dashboards. I coordinated stakeholders and mentored junior analysts.',
         ('Watch the Fusion project video by Pixonal', 'https://vimeo.com/1024637892')),
        ('cps', 'National traffic forecasting', 'CPS Infraestructuras · Spain', 'Data Analyst',
         'I combined detector readings and live traffic feeds to produce daily traffic forecasts for Spain’s road network and support planning for peak travel days and special events.',
         ('CPS traffic management services (context)', 'https://cps.es/movilidad-y-gestion-del-trafico/')),
    ]),
    ('research', 'Safety & mobility research', [
        ('phoebe', 'PHOEBE', 'Aimsun · Greece, Spain and United Kingdom (project pilots)', 'Predictive road safety',
         'I worked on integrating iRAP safety scores into transport models to study road safety through simulation.',
         ('European Commission project profile', 'https://cordis.europa.eu/project/id/101076963')),
        ('improvebus', 'IMPROVEBUS', 'Universidade da Coruña · A Coruña, Spain', 'Mobility research',
         'I analysed bus location records with Python and SQL to measure service reliability. The research examined how dedicated bus infrastructure affects public transport performance.',
         ('University project profile', 'https://www.agrupacionciteec.udc.es/2019/01/01/improvebus-paradas-transbordos-y-reserva-de-plataforma-analisis-experimental-y-modelizacion-de-su-influencia-en-sistemas-de-autobus/')),
    ]),
    ('planning', 'Transport planning & engineering', [
        ('galicia-lugo', 'Public transport in Galicia and Lugo', 'iPlan Movilidad · Galicia, Spain', 'Transport Engineer',
         'I analysed demand and service performance for Galicia’s Public Transport Plan and prepared technical reports for the Lugo mobility service.',
         ('Lugo metropolitan transport plan (context)', 'https://www.elprogreso.es/lugo/xunta-y-ayuntamientos-del-area-de-lugo-renuevan-el-plan-de-transporte-metropolitano/20170512165440405285.html')),
        ('norvento', 'Wind farm access design', 'Norvento Enerxía · Spain', 'Civil Engineer',
         'I designed access roads for wind farms, checking that construction vehicles and equipment could reach each site.',
         ('Norvento wind energy coverage (context)', 'https://elperiodicodelaenergia.com/norvento-conecta-los-seis-parques-eolicos-que-ha-construido-en-galicia-para-un-total-de-128-mw/')),
    ]),
]


FEATURED = [
    ('brighton-hove', 'brighton', 'Brighton & Hove', 'Lead Transport Modeller',
     'I led the modelling for a real-time digital twin designed to improve bus reliability.'),
    ('abu-dhabi', 'fusion', 'Fusion Engine · Abu Dhabi', 'Analytics project lead',
     'I led delivery of a mobility data platform for forecasting and operational reporting.'),
    ('wiesbaden', 'wiesbaden', 'Wiesbaden', 'Project Manager · Aimsun Live Maintenance',
     'I manage the maintenance project for Wiesbaden’s live traffic forecasting system.'),
]


def render_featured():
    return '\n'.join(
        f'''<a href="#{slug}" class="feature feature-{style}">
          <span class="feature-visual" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="feature-role">{escape(role)}</span>
          <strong>{escape(title)}</strong>
          <span>{escape(description)}</span>
          <span class="feature-arrow" aria-hidden="true">↘</span>
        </a>'''
        for slug, style, title, role, description in FEATURED
    )


def render_case(case):
    slug, title, context, role, description, source = case
    link = ''
    if source:
        label, href = source
        link = f'\n      <a class="source" href="{escape(href)}">{escape(label)} <span aria-hidden="true">↗</span></a>'
    trigger = ''
    if slug == 'abu-dhabi':
        trigger = '\n      <button class="video-trigger" type="button" aria-haspopup="dialog" hidden>Play the Pixonal video</button>'
    return f'''<article class="project" id="{escape(slug)}">
      <p class="context">{escape(context)}</p>
      <h3>{escape(title)}</h3>
      <p class="role">{escape(role)}</p>
      <p>{escape(description)}</p>{trigger}{link}
    </article>'''


def write_professional_page():
    navigation = ''.join(f'<a href="#{slug}">{escape(title)}</a>' for slug, title, _ in GROUPS)
    sections = []
    for slug, title, cases in GROUPS:
        cards = '\n'.join(render_case(case) for case in cases)
        sections.append(f'''<section class="group" id="{slug}" aria-labelledby="{slug}-title">
      <h2 id="{slug}-title">{escape(title)}</h2>
      <div class="grid">{cards}</div>
    </section>''')
    page = Path('src/professional.html').read_text()
    page = page.replace('@@categories', navigation).replace('@@featured', render_featured()).replace('@@groups', '\n'.join(sections))
    Path('docs/professional-projects.html').write_text(page)
    Path('docs/professional.css').write_text(Path('src/professional.css').read_text())
    Path('docs/professional.js').write_text(Path('src/professional.js').read_text())
