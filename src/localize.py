"""Build both languages from the same portfolio templates."""

import json
import re
from pathlib import Path


SPANISH = json.loads(Path(__file__).with_name('es.json').read_text(encoding='utf-8'))
SITE_URL = 'https://mavazvar95.github.io/Portfolio/'


def translate(text, language):
    return SPANISH.get(text, text) if language == 'es' else text


def localize(template, language):
    def replacement(match):
        text = match[1]
        return SPANISH[text] if language == 'es' else text

    return re.sub(r'\[\[t:(.*?)\]\]', replacement, template)


def language_links(language, filename, standalone=False):
    if standalone:
        alternate = 'docs/es/' + filename
    elif language == 'en':
        alternate = 'es/' + filename
    else:
        alternate = '../' + filename
    other = 'en' if language == 'es' else 'es'
    names = {'en': 'English', 'es': 'Español'}
    links = {
        language: f'<span lang="{language}" aria-current="true" aria-label="{names[language]}">{language.upper()}</span>',
        other: f'<a class="other-language" href="{alternate}" lang="{other}" hreflang="{other}" aria-label="{names[other]}">{other.upper()}</a>',
    }
    label = translate('Language', language)
    return f'<div class="languages" role="group" aria-label="{label}">{links["en"]}{links["es"]}</div>'


def language_metadata(language, filename):
    urls = {
        'en': SITE_URL + filename,
        'es': SITE_URL + 'es/' + filename,
    }
    return (
        f'<link rel="canonical" href="{urls[language]}">\n'
        f'<link rel="alternate" hreflang="en" href="{urls["en"]}">\n'
        f'<link rel="alternate" hreflang="es" href="{urls["es"]}">\n'
        f'<link rel="alternate" hreflang="x-default" href="{urls["en"]}">'
    )
