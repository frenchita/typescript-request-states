# Estados de una petición en TypeScript

Una demo de cuatro estados modelados con una unión discriminada. Incluye un ejemplo que falla a propósito para mostrar cómo `never` detecta un estado sin manejar.

## Requisitos

- Node.js en una versión LTS, 22 o posterior, con npm.
- Git, acceso de lectura al repositorio, permiso de escritura local y acceso al registro de npm para instalar TypeScript.
- Linux, macOS o Windows. Los comandos son iguales en Bash y PowerShell. No necesitás cuentas de servicios, credenciales ni permisos de administrador.

## Instalación

1. Cloná el repositorio y entrá a la carpeta:

   ```bash
   git clone https://github.com/frenchita/typescript-request-states.git
   cd typescript-request-states
   ```

2. Instalá TypeScript como dependencia local:

   ```bash
   npm install
   ```

## Configuración

`.env.example` no define variables. No hay que copiarlo a `.env` ni obtener ningún valor: la demo usa datos locales. Las opciones del compilador se configuran en `tsconfig.json`.

## Ejecución y verificación

Corré estos comandos en orden desde la raíz. Si falla el chequeo o la compilación, no sigas con el siguiente comando.

```bash
npm run check
npm run build
npm start
```

El chequeo y la compilación no deberían emitir diagnósticos. Además del encabezado de npm, la demo imprime:

```text
Ready to load
Loading
Loaded: Ada
Request failed: Timeout
```

Para verificar que se detecta un estado sin manejar, ejecutá aparte:

```bash
npm run check:missing
```

Este script debe salir con código distinto de cero. El diagnóstico esperado contiene:

```text
error TS2345: Argument of type '{ status: "cancelled"; }' is not assignable to parameter of type 'never'.
```

El archivo de prueba extiende la unión solo para ese chequeo; no entra en la compilación normal.

## Estructura del proyecto

```text
.
├── .env.example              # Indica que no hay variables de entorno.
├── .gitignore                # Excluye dependencias, salida del build y configuración local.
├── README.md                 # Instrucciones de instalación y ejecución.
├── package.json              # Scripts de npm y versión de TypeScript.
├── tsconfig.json             # Chequeo estricto y compilación de src a dist.
├── fixtures/
│   └── missing-case.ts       # Ejemplo que deja sin manejar la variante cancelled.
└── src/
    ├── demo.ts               # Ejecuta el renderizador para las cuatro variantes.
    ├── render-state.ts       # Genera mensajes y comprueba exhaustividad.
    └── request-state.ts      # Define la unión discriminada.
```

## Solución de problemas

- `npm error code ENOENT` con una referencia a `package.json`: comprobá que la terminal esté en la carpeta clonada, donde está el manifiesto.
- `sh: 1: tsc: not found` en Linux, o un mensaje de que `tsc` no se reconoce en Windows: volvé al paso de instalación de dependencias en la raíz. No hace falta instalar TypeScript globalmente.
- `MODULE_NOT_FOUND` para `dist/demo.js`: ejecutá el script de compilación antes de iniciar la demo y verificá que haya terminado sin errores.
- `TS2345` con `cancelled` y `never`: es la salida esperada del chequeo aislado. Si ves ese diagnóstico en el chequeo normal después de agregar el estado al código de `src`, manejalo en el `switch` con un retorno propio.

## Licencia

Dominio público ([The Unlicense](https://unlicense.org)). Podés usar, copiar, modificar, distribuir y vender este código, para lo que quieras, sin pedir permiso y sin nombrar al autor. Ver [LICENSE](LICENSE).

---

📖 Tutorial completo: https://danielsegovia.com/tutoriales/uniones-discriminadas-typescript/
