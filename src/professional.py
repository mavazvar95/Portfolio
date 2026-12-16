from html import escape
from pathlib import Path

from content import aimsun_work


def aimsun_case(index, slug, location):
    title, role, description, source_label, href = aimsun_work[index]
    return slug, title, 'Aimsun · ' + location, role, description, (source_label, href)


# Slug, title, employer or location, role, contribution, optional public source.
GROUPS = [
    ('modelling', 'Modelling & simulation', [
        aimsun_case(0, 'brighton-hove', 'UK'),
        aimsun_case(2, 'twin-cat', 'Barcelona'),
    ]),
    ('operations', 'Live traffic operations', [
        aimsun_case(1, 'wiesbaden', 'Germany'),
        ('zagreb', 'Zagreb', 'Aimsun · Croatia', 'Real-time traffic monitoring',
         'I helped implement real-time traffic monitoring to support signal operations and congestion management.', None),
    ]),
    ('analytics', 'Data platforms & forecasting', [
        ('abu-dhabi', 'Fusion Engine · Abu Dhabi', 'Aimsun · United Arab Emirates', 'Analytics project lead',
         'I led the design and implementation of a centralised mobility data platform. The work brought together operational KPIs, Parquet datasets, traffic forecasts and automated dashboards. I coordinated stakeholders and mentored junior analysts.', None),
        ('cps', 'National traffic forecasting', 'CPS Infraestructuras · Spain', 'Data Analyst',
         'I combined detector readings and live traffic feeds to produce daily traffic forecasts for Spain’s road network and support planning for peak travel days and special events.', None),
    ]),
    ('research', 'Safety & mobility research', [
        ('phoebe', 'PHOEBE', 'Aimsun · Research', 'Predictive road safety',
         'I worked on integrating iRAP safety scores into transport models to study road safety through simulation.',
         ('Aimsun research article', 'https://www.aimsun.com/innovation-blog/road-safety/')),
        ('improvebus', 'IMPROVEBUS', 'Universidade da Coruña · Spain', 'Mobility research',
         'I analysed bus location records with Python and SQL to measure service reliability. The research examined how dedicated bus infrastructure affects public transport performance.', None),
    ]),
    ('planning', 'Transport planning & engineering', [
        ('galicia-lugo', 'Public transport in Galicia and Lugo', 'iPlan Movilidad · Spain', 'Transport Engineer',
         'I analysed demand and service performance for Galicia’s Public Transport Plan and prepared technical reports for the Lugo mobility service.', None),
        ('norvento', 'Wind farm access design', 'Norvento Enerxía · Spain', 'Civil Engineer',
         'I designed access roads for wind farms, checking that construction vehicles and equipment could reach each site.', None),
    ]),
]


def render_case(case):
    slug, title, context, role, description, source = case
    link = ''
    if source:
        label, href = source
        link = f'\n      <a class="source" href="{escape(href)}">{escape(label)} <span aria-hidden="true">↗</span></a>'
    return f'''<article class="project" id="{escape(slug)}">
      <p class="context">{escape(context)}</p>
      <h3>{escape(title)}</h3>
      <p class="role">{escape(role)}</p>
      <p>{escape(description)}</p>{link}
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
    page = page.replace('@@categories', navigation).replace('@@groups', '\n'.join(sections))
    Path('docs/professional-projects.html').write_text(page)
    Path('docs/professional.css').write_text(Path('src/professional.css').read_text())
