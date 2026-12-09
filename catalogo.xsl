<?xml version="1.0" encoding="UTF-8"?>
<!--
  catalogo.xsl
  Convierte data/datos.xml en la tabla HTML del catálogo.
  Genera solo el bloque de la tabla; tools/generar_catalogo.py lo inserta en catalog.html.
-->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <!-- Raíz: contenedor con desplazamiento (para móvil) y tabla accesible. -->
  <xsl:template match="/destinos">
    <div class="tabla-contenedor" role="region" tabindex="0"
         aria-label="Tabla de destinos turísticos de Barahona; se puede desplazar horizontalmente">
      <table class="tabla-destinos">
        <caption>
          Destinos turísticos de Barahona (<xsl:value-of select="count(destino)"/> destinos)
        </caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Destino</th>
            <th scope="col">Localidad</th>
            <th scope="col">Categoría</th>
            <th scope="col">Descripción</th>
          </tr>
        </thead>
        <tbody>
          <xsl:apply-templates select="destino"/>
        </tbody>
      </table>
    </div>
  </xsl:template>

  <!-- Una fila por destino; el nombre es el encabezado de la fila.
       El id de la fila permite enlazar a un destino concreto (catalog.html#D01). -->
  <xsl:template match="destino">
    <tr id="{@id}">
      <td><xsl:value-of select="@id"/></td>
      <th scope="row"><xsl:value-of select="nombre"/></th>
      <td><xsl:value-of select="localidad"/></td>
      <td><xsl:value-of select="categoria"/></td>
      <td><xsl:value-of select="descripcion"/></td>
    </tr>
  </xsl:template>

</xsl:stylesheet>
