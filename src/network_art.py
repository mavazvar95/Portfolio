"""Original editorial diagrams for the featured work. Coordinates are schematic."""

FEATURE_MAPS = {
    'brighton': {
        'background': (
            'M34 0 L70 70 101 111 124 201 131 300 M100 0 L120 67 191 131 215 214 225 300 '
            'M208 0 L251 58 287 133 303 236 319 300 M340 0 L358 62 381 112 426 180 443 264 465 300 '
            'M490 0 L514 59 526 122 571 175 600 292 M574 0 L596 53 626 124 640 175 '
            'M0 158 L105 128 191 131 287 133 381 112 526 122 640 75 '
            'M0 216 L124 201 215 214 303 236 426 180 526 122 '
            'M70 70 L120 67 251 58 358 62 514 59 636 15 M215 214 L185 270 131 300 '
            'M426 180 L571 175 640 214 M303 236 L443 264 600 292'
        ),
        'reference': 'M0 245 C87 244 140 204 215 214 S329 233 381 178 S524 103 640 75',
        'route': 'M100 260 C137 243 176 243 215 214 L287 133 L381 112 C443 97 482 99 526 73 L608 26',
        'nodes': [(215, 214), (287, 133), (381, 112), (526, 73)],
    },
    'fusion': {
        'background': (
            'M81 47 H194 L320 146 H440 L558 50 M82 130 H194 L320 146 H555 '
            'M81 232 H194 L320 146 H443 L552 241 '
            'M110 87 H214 M104 178 H218 M388 95 H485 M391 204 H488 '
            'M194 47 V232 M440 50 V241'
        ),
        'reference': 'M194 130 L320 146 440 50 H578 M320 146 L443 241 H578',
        'route': 'M82 130 H194 L320 146 H558',
        'nodes': [(82, 130), (194, 130), (320, 146), (558, 146)],
    },
    'wiesbaden': {
        'background': (
            'M15 46 L121 61 203 32 290 54 432 15 545 44 640 16 '
            'M4 165 L95 133 209 159 270 125 362 138 471 89 628 117 '
            'M0 250 L116 218 192 208 270 242 380 205 521 228 640 203 '
            'M121 61 L95 133 116 218 154 300 M203 32 L209 159 192 208 214 300 '
            'M290 54 L270 125 270 242 295 300 M432 15 L471 89 418 162 380 205 410 300 '
            'M545 44 L471 89 538 155 521 228 551 300'
        ),
        'reference': 'M95 133 L209 159 270 125 362 138 471 89 628 117',
        'route': 'M43 280 L116 218 L192 208 L270 125 L362 138 L418 162 L538 155 L613 201',
        'nodes': [(116, 218), (270, 125), (418, 162), (538, 155)],
    },
}


def network_nodes(points, radius=5):
    return ''.join(f'<circle class="network-node" cx="{x}" cy="{y}" r="{radius}"/>' for x, y in points)


def featured_diagram(style):
    diagram = FEATURE_MAPS[style]
    route = diagram['route']
    return (
        '<svg class="feature-visual network-art" viewBox="0 0 640 300" '
        'preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
        f'<path class="network-minor" d="{diagram["background"]}"/>'
        f'<path class="network-alternate" d="{diagram["reference"]}"/>'
        f'<path class="network-halo" d="{route}"/>'
        f'<path class="network-route" d="{route}"/>'
        f'<path class="network-signal" pathLength="100" d="{route}"/>'
        f'{network_nodes(diagram["nodes"], 6)}</svg>'
    )
