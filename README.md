# Monarca · Flores & Detalles

Sitio web estático (HTML, CSS y JavaScript, sin dependencias).

## Ver el sitio
Abre `index.html` en el navegador. En producción se publica en AWS (ver abajo).

## Personalizar
Todo lo editable está en **`js/config.js`**:
- `whatsapp`: número con indicativo (ej. `573001234567`). Los pedidos llegan aquí.
- `telefono`, `direccion`, `horario`, `instagram`, `mapa`.
- `productos`: nombre, categoría, precio (`null` = "Precio a consultar"), descripción y `foto`.

**Catálogo y carrito en pausa:** mientras no haya inventario están ocultos. Para mostrarlos,
quita `class="sin-tienda"` de la etiqueta `<html>` en `index.html`.

Para usar fotos reales, guárdalas en `img/productos/` y pon la ruta en `foto`
(ej. `"img/productos/ramo-rosas.jpg"`). Sin foto se muestra una ilustración.

## Publicación en AWS (www.monarcafloresydetalles.com)

La página se sirve desde **S3 + CloudFront** con HTTPS, y se publica sola con
**GitHub Actions** cada vez que hay cambios en la rama `main`. No se guardan claves
de AWS en GitHub: GitHub entra con un rol temporal (OIDC).

Costo aproximado: USD 0,50/mes de la zona DNS + centavos de S3/CloudFront.

### Paso 1 · Zona DNS (solo si el dominio NO se compró en Route 53)
1. Entra a AWS y cambia la región a **us-east-1 (Norte de Virginia)**.
2. CloudFormation → *Crear pila* → *Cargar un archivo de plantilla* → `infra/aws-dns.yml`.
   Nombre: `monarca-dns`.
3. Cuando termine, en **Salidas** copia los 4 `NameServers` y ponlos como
   servidores de nombres (DNS / Nameservers) en la página donde compraste el dominio.
4. Copia también el `HostedZoneId`.

Si el dominio se compró en Route 53, ya existe la zona: busca su ID en
Route 53 → Zonas alojadas.

### Paso 2 · Página web
1. En **us-east-1**, CloudFormation → *Crear pila* → `infra/aws-web.yml`. Nombre: `monarca-web`.
2. Parámetros: elige la zona del paso 1 en `HostedZoneId`; deja los demás como están.
3. Marca la casilla que permite crear roles de IAM y crea la pila.
   Tarda unos 10–30 minutos (el certificado se valida solo cuando los servidores de nombres ya apuntan a Route 53).

### Paso 3 · Conectar GitHub
En GitHub → repositorio **Monarca** → *Settings → Secrets and variables → Actions → Variables*,
crea estas tres variables con los valores de **Salidas** del paso 2:

| Variable | Salida |
|---|---|
| `AWS_ROLE_ARN` | `AwsRoleArn` |
| `SITE_BUCKET` | `SiteBucket` |
| `CF_DISTRIBUTION_ID` | `DistributionId` |

### Paso 4 · Publicar
Cada cambio que llegue a `main` se publica solo (pestaña *Actions*). También se puede
lanzar a mano: *Actions → Publicar página en AWS → Run workflow*.
