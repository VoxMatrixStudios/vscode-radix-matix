# Changelog - Radix Matix para VS Code

Todos los cambios notables de la extensión se documentan en este archivo.

## [2.3.3] - 2027-01-01

### Cambiado

- Actualizado el ícono SVG de los archivos `.rxm` (`icons/rm-icon.svg`) con el nuevo isotipo de Radix Matix.

## [2.3.2] - 2026-12-30

### Cambiado

- Badge del README actualizado a `2.3.2`.
- Alias y palabra clave `"rxm"` añadidos en `package.json`.
- `scopeName` y nombres de token de la gramática unificados a `.rxm` (`source.rxm`).

## [2.3.1] - 2026-12-30

### Añadido

- Resaltado, sangría automática y autocompletado para **Radix Matix v3.0**: `intentar`/`capturar`/`finalmente`, `segun`/`caso`/`defecto`, `lanzar`/`afirmar`, diccionarios (`claves`, `valores`, `pares`, `obtener`, `limpiar`), conjuntos (`conjunto`, `union`, `interseccion`, `diferencia`, `a_lista`) y funciones de texto/lista (`mayusculas`, `minusculas`, `reemplazar`, `dividir`, `recortar`, `subtexto`, `unir`, `insertar`, `invertir`, `sublista`) con sus equivalentes en inglés (149 elementos en módulo alto).

## [2.3.0] - 2026-12-30

### Añadido

- Soporte para cabecera v3 (`#! version X.Y`) en el resaltado de sintaxis.
- Detección de `#! modulo` en `extension.js` compatible con líneas en blanco y comentarios `//` de la cabecera v3.
- Exclusión de `__pycache__/` y `*.pyc` en `.gitignore` y `.vscodeignore`.

### Cambiado

- **Extensión de archivo oficial: `.rxm`** (en reemplazo de `.rm`) en `package.json` y `README.md`.
- **Paquete ~3× más ligero (1.23 MB → 414 KB):** se eliminaron los PNG duplicados y sin uso (`icons/icon.png` e `icons/rm-icon.png`).
- **IntelliSense simplificado y en caché:** el catálogo se extrajo a `catalogo.json` y `extension.js` se redujo de 224 a 94 líneas.

## [2.2.5] - 2026-11-11

### Añadido

- Al pulsar Enter después de una línea que termina en `:` (`si`, `para`, `funcion`...) el editor sangra automáticamente.

### Cambiado

- Los errores se subrayan completos (el token entero), no solo 1 carácter o una palabra.
- Los errores de nivel (por ejemplo usar `<<` en el módulo alto) se marcan en su línea real y no en la línea 1. Requiere el lenguaje 2.2.6 o superior.
- La gramática ya no pinta `entero(...)` como tipo cuando se usa como función, ni una variable llamada `e` como constante matemática. Se quitó `function`, que no es palabra clave.

## [2.2.4] - 2026-11-10

### Añadido

- Resaltado de textos con comillas simples: `'hola'`, `'dijo "hola"'`.
- Resaltado de textos con variables con comillas simples: `r'Hola {nombre}'`.
- Cierre automático y envoltura (`surroundingPairs`) de la comilla simple, sin duplicarla dentro de textos y comentarios.
- Secciones de instalación, solución de problemas y enlaces en el README.

### Cambiado

- `.gitignore` ignora todos los `*.vsix` (el paquete ya no se guarda en el repositorio).

## [2.2.3]

### Cambiado

- Corrección del README y de los campos del `package.json`.
- Los diagnósticos se desactivan en carpetas no confiables.

## [2.2.2]

### Añadido

- Autocompletado filtrado por la cabecera `#! modulo alto|medio|bajo`.

## [2.2.1]

### Añadido

- Diagnósticos en tiempo real con `rm_check.py` (validados por documento, con tiempo límite de 5 s).
- Ajustes `radixmatix.corePath`, `radixmatix.pythonPath` y `radixmatix.diagnosticos`.

### Corregido

- Snippets bilingües (`func`, marcadores en `para`, `for`, `cada`, `every`, `despues`).
