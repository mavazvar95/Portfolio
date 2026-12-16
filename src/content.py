linkedin='https://www.linkedin.com/in/miguel-%C3%A1ngel-v%C3%A1zquez-varela-0a9744127/'
github='https://github.com/mavazvar95'
gallery='https://mavazvar95.github.io/30DayMapChallenge2026-gallery/'
labs=github+'/data_portfolio/blob/main/labs/python/'
jobs=[
('Oct 2023 – Present','Aimsun','Transport modelling & product analytics','I design and simulate traffic networks, work with mobility data and manage a live traffic system maintenance project.'),
('Feb 2022 – Sep 2023','CPS Infraestructuras','Traffic & transport analytics','I combined detector readings and live traffic feeds to forecast daily demand on Spain’s roads and support planning for peak travel days.'),
('Oct 2021 – Jan 2022','Universidade da Coruña','Mobility research','I used Python and SQL to turn bus location records into measures of service reliability in A Coruña.'),
('Feb 2021 – Aug 2021','iPlan Movilidad','Transport engineering','I analysed service performance and demand for the Galicia Public Transport Plan and prepared reports for the Lugo mobility service.'),
('Jul 2020 – Jan 2021','Norvento Enerxía','Civil engineering','I designed access roads for wind farms, checking how construction vehicles and equipment could reach each site.')]
aimsun_work = [
    (
        'Brighton & Hove',
        'Lead Transport Modeller',
        'I led transport modelling for a traffic digital twin designed to improve bus reliability along Lewes Road and Valley Gardens. The project combines live data from Yunex Traffic with Aimsun simulation to forecast traffic conditions up to 60 minutes ahead.',
        'Aimsun project announcement',
        'https://www.aimsun.com/latest/brighton-traffic-digital-twin-buses/',
    ),
    (
        'Wiesbaden',
        'Project Manager · Aimsun Live Maintenance',
        'I manage the maintenance project for Wiesbaden’s Aimsun Live system, coordinating client communication, team priorities and delivery. Aimsun Live forecasts traffic and helps operators compare response plans.',
        'Aimsun case study',
        'https://www.aimsun.com/uncategorized/wiesbaden-digi-v/',
    ),
    (
        'Twin.Cat',
        'Transport Modeller · Network Design',
        'I contribute to the design of the road network model for Barcelona’s metropolitan traffic digital twin. The project initially covers 326 km of roads and combines live data with simulation to help operators anticipate congestion and evaluate traffic measures.',
        'Project coverage in Spanish',
        'https://www.europapress.es/catalunya/noticia-govern-crea-gemelo-digital-pionero-optimizar-trafico-prevenir-incidencias-viales-20260826142258.html',
    ),
]
projects=[
('Transport Modelling','Beyond the charging hubs','Can an electric car cross Spain using stations outside major charging clusters?','DBSCAN · OSRM · GIS',gallery+'day-04-clusters/','route','With 250 km of usable range, the model finds four charging stops between A Coruña and Almería. All four fall outside the clusters. The model minimises stops, then distance. It cannot predict queues or availability.'),
('GIS & Cartography','Inside Barcelona’s blocks','Compare the open space behind street façades in three parts of Barcelona.','Cadastre · GIS · SVG',gallery,'blocks','I subtracted building footprints from street blocks and separated enclosed courtyards from other gaps. The three samples illustrate urban form. They do not measure public access.'),
('Data Science','New York by bike','When do people ride, for how long, and from which stations?','Python · pandas · seaborn',github+'/data_portfolio/tree/main/showcase/python/case_studies/citibike_nyc_eda/','arcs','The notebook explores Citi Bike usage by hour, duration and station. Trip counts describe recorded journeys. They cannot tell us why someone chose a bicycle.'),
('Personal Experiments','The shape of daylight','Move the sun across a 3D model of A Coruña and watch the streets change.','Three.js · LiDAR · SunCalc',gallery+'day-05-sight/','sun','Change the date, time and viewpoint to compare shadows. Simplified roofs and historical elevation data limit what the scene can tell us about a building today.'),
('Artificial Intelligence','A classification notebook','A learning exercise on how to evaluate a logistic regression classifier.','Python · scikit-learn',labs+'09_machine_learning/09_03_classification.ipynb','dots','This study notebook explores classification and evaluation metrics. The illustration is schematic and does not show measured model performance.'),
('Python & Automation','Reading the web with Python','A practical notebook on HTTP requests, parameters and errors.','Python · Requests',labs+'12_scraping/12_01_requests_basics.ipynb','lines','This learning notebook walks through GET requests, headers and status codes, the first steps in building a repeatable data collection process.')]
# Label, question, practical example, methods, next discipline indices, evidence
disciplines=[
('Mobility','Where should a driver stop?', 'I model trips on a road network, then vary the usable range to see which charging stops still work. A site outside a busy cluster can make a long journey possible.', 'Routing · OSRM · DBSCAN', [1,3],0),
('Engineering','What makes a route feasible?', 'I turn physical constraints into tests. On the route to Almería, I check the longest leg against available range and limit the extra distance a driver can travel.', 'Network design · Scenario testing',[0,4],0),
('Programming','Can I repeat the analysis?', 'I use Python and SQL to make data collection and processing repeatable. This notebook starts with the request itself, from sending parameters to handling HTTP errors.', 'Python · SQL · Requests',[4,5],5),
('Geospatial','What lies behind a façade?', 'I overlay building footprints on Barcelona’s street blocks. Subtracting the buildings reveals gaps, which I classify by whether they touch the block boundary.', 'GIS · Spatial overlays · Cadastre',[1,2],1),
('Data analytics','When do people ride?', 'I group Citi Bike journeys by time and station to explore daily peaks. Trip duration adds context to the counts, although neither measure tells us why someone travelled.', 'pandas · Seaborn · Python',[0,2],2),
('AI & automation','Which errors matter most?', 'I use forecasting and anomaly detection in mobility work. In this separate study notebook I explore classification, where missed cases and false alarms have different costs.', 'scikit-learn · Logistic regression',[4,2],4)]
notes=[
('Which charging sites matter on a long journey?', 'I grouped high-power charging sites by proximity, then checked which sites a road-based route actually used. The first step used a 5 km neighbourhood and at least five observations, including the site itself.', 'Road distance and local density answer different questions. This result describes one modelled route, not every possible trip.'),
('How do you measure the space inside a block?', 'I compared three windows in Eixample, Gràcia and Poblenou. I combined the footprints inside each block before subtracting them, so overlaps would not count twice.', 'The samples represent three selected areas. A gap on a map is not evidence that a pedestrian can enter it.'),
('What does a typical ride hide?', 'I look at hourly departures, time spent in the saddle and station activity separately. Each view answers a different question about how the system is used.', 'The analysis is exploratory. A busy station may reflect many factors, including the number of bikes available.'),
('Which buildings cast the longest shadows?', 'I combine building geometry and elevation data with the sun’s position. Changing the hour while fixing the viewpoint makes it easier to isolate the effect of sunlight.', 'This is an exploratory reconstruction of A Coruña, not a current daylight assessment.'),
('How do I read a classification result?', 'I use a logistic regression exercise to connect features and predicted labels with evaluation metrics. The notebook documents my learning process.', 'This is a practice exercise, not a deployed traffic prediction system.'),
('What should a collection script check first?', 'I start with a single request and inspect the response status before working with the returned data. I then vary the query parameters and headers.', 'A successful request alone says nothing about data quality or permission to reuse the response.')]
