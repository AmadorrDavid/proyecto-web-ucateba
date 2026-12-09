#!/usr/bin/env python3
"""
Regenera el catálogo de catalog.html a partir de data/datos.xml.

Pasos:
  1. Valida data/datos.xml contra data/datos.xsd (si falla, se detiene).
  2. Aplica data/catalogo.xsl al XML.
  3. Inserta el resultado en catalog.html entre los marcadores
     <!-- CATALOGO:INICIO --> y <!-- CATALOGO:FIN -->.

Uso (desde la carpeta raíz del proyecto):
  python tools/generar_catalogo.py
  python tools/generar_catalogo.py --solo-validar

Requiere: pip install lxml
"""
import re
import sys
from pathlib import Path

from lxml import etree

RAIZ = Path(__file__).resolve().parent.parent
XML = RAIZ / "data" / "datos.xml"
XSD = RAIZ / "data" / "datos.xsd"
XSL = RAIZ / "data" / "catalogo.xsl"
HTML = RAIZ / "catalog.html"

INICIO = "<!-- CATALOGO:INICIO -->"
FIN = "<!-- CATALOGO:FIN -->"


def validar():
    esquema = etree.XMLSchema(etree.parse(str(XSD)))
    documento = etree.parse(str(XML))
    if esquema.validate(documento):
        print(f"OK: {XML.name} es válido contra {XSD.name} "
              f"({len(documento.getroot())} destinos).")
        return documento
    print(f"ERROR: {XML.name} no es válido contra {XSD.name}:")
    for error in esquema.error_log:
        print(f"  línea {error.line}: {error.message}")
    sys.exit(1)


def transformar(documento):
    hoja = etree.XSLT(etree.parse(str(XSL)))
    return str(hoja(documento))


def insertar(fragmento):
    pagina = HTML.read_text(encoding="utf-8")
    patron = re.compile(re.escape(INICIO) + r".*?" + re.escape(FIN), re.DOTALL)
    if not patron.search(pagina):
        print(f"ERROR: no encontré los marcadores {INICIO} y {FIN} en {HTML.name}.")
        sys.exit(1)
    bloque = f"{INICIO}\n{fragmento.strip()}\n{FIN}"
    HTML.write_text(patron.sub(lambda _: bloque, pagina, count=1), encoding="utf-8")
    print(f"OK: {HTML.name} actualizado.")


if __name__ == "__main__":
    doc = validar()
    if "--solo-validar" not in sys.argv:
        insertar(transformar(doc))
