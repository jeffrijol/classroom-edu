# Cómo obtener las credenciales (`credentials.json`) para Google Classroom API

Para que tu aplicación web MVP (o los scripts de automatización) pueda interactuar con Google Classroom en nombre tuyo o de tu cuenta institucional, necesitas generar un archivo de credenciales de tipo **OAuth 2.0**.

Sigue este paso a paso detallado:

## Paso 1: Crear o Seleccionar un Proyecto en Google Cloud
1. Entra a la [Consola de Google Cloud](https://console.cloud.google.com/).
2. Inicia sesión con la cuenta de Google que vayas a usar para administrar el Google Classroom.
3. En la esquina superior izquierda (junto al logo de Google Cloud), haz clic en el selector de proyectos.
4. Haz clic en **"Proyecto Nuevo"** (New Project).
5. Ponle un nombre descriptivo, por ejemplo, `Plataforma Educativa MVP`.
6. Haz clic en **"Crear"** y espera unos segundos a que finalice.

## Paso 2: Habilitar la API de Google Classroom
1. Con tu proyecto seleccionado, abre el menú de navegación (las tres rayas arriba a la izquierda) y ve a **"API y servicios" -> "Biblioteca"** (APIs & Services > Library).
2. En el buscador, escribe `Google Classroom API`.
3. Selecciona el primer resultado y haz clic en el botón azul **"Habilitar"** (Enable).

## Paso 3: Configurar la Pantalla de Consentimiento OAuth
Antes de crear credenciales, Google requiere que configures cómo se mostrará la solicitud de permisos a los usuarios (en este caso, a ti mismo).
1. Ve a **"API y servicios" -> "Pantalla de consentimiento de OAuth"**.
2. Te pedirá elegir un "User Type":
   - **Interno:** (Solo disponible si usas Google Workspace empresarial/escolar). Ideal porque restringe el uso a usuarios de tu organización.
   - **Externo:** Si estás usando una cuenta de `@gmail.com` gratuita. 
3. Haz clic en **"Crear"**.
4. Llena los datos obligatorios (Nombre de la App, Correo de asistencia, y Correo del desarrollador al final). Los demás campos los puedes dejar vacíos.
5. Sigue haciendo clic en **"Guardar y Continuar"** hasta el final (no necesitas agregar Scopes en este paso, la CLI los solicitará en tiempo de ejecución).
6. **Importante (Solo para Externo):** Si elegiste "Externo", tu app estará en estado "De prueba" (Testing). Abajo, en la sección **"Usuarios de prueba"** (Test users), asegúrate de hacer clic en "Add users" y poner tu propio correo (el mismo de la cuenta de Google Classroom) para que puedas autenticarte sin publicar la app.

## Paso 4: Crear la Credencial (El archivo JSON)
1. Ve a **"API y servicios" -> "Credenciales"** (Credentials).
2. Haz clic en el botón superior que dice **"+ Crear credenciales"** (+ Create Credentials).
3. Selecciona **"ID de cliente de OAuth"** (OAuth client ID).
4. En "Tipo de aplicación" (Application type), selecciona **"App de escritorio"** (Desktop app). *Aviso: Aunque el proyecto sea web, el script temporal local actuará como una app instalada local.*
5. Ponle un nombre (ej. `Script de Matrícula`).
6. Haz clic en **"Crear"**.
7. Aparecerá una ventana confirmando que se ha creado. Haz clic en el texto **"Descargar JSON"** o utiliza la flecha de descarga a la derecha de tu Client ID en la lista.

## Paso 5: Guardar el Archivo
1. El archivo descargado tendrá un nombre largo (ej. `client_secret_xxxxxxxxxx.apps.googleusercontent.com.json`).
2. Mueve este archivo al directorio raíz de tu proyecto: `d:\desarrollo\mcp-classroom\`.
3. **Renómbralo** exactamente a: `credentials.json`.
4. **¡Atención a la Seguridad!** Asegúrate de que `credentials.json` y `token.json` estén en tu archivo `.gitignore` para no subir tus claves a GitHub.

> [!IMPORTANT]
> **Restricción de Cuentas Personales (@gmail.com):**
> Si usas una cuenta de Gmail gratuita, la API **no permite** activar cursos automáticamente. El script los creará en estado `PROVISIONED`. Para activarlos, el profesor debe entrar manualmente a [classroom.google.com](https://classroom.google.com) y hacer clic en "Aceptar". Solo entonces el script podrá matricular alumnos o publicar anuncios.

---

### ¿Qué pasa cuando ejecuto el script?
La primera vez que se ejecute el script `classroom_orchestrator.js`:
- El script leerá el `credentials.json`.
- Te abrirá una ventana en tu navegador pidiendo que inicies sesión en tu cuenta de Google.
- Te advertirá que la app no está verificada (esto es normal, porque la creaste tú mismo). Debes hacer clic en **"Avanzado"** y luego en **"Ir a Plataforma Educativa MVP (inseguro)"**.
- Aceptas los permisos (Ver, crear e interactuar con tus clases en Google Classroom).
- El sistema te devolverá a la terminal y creará un archivo automático llamado `token.json`. ¡Listo! Las próximas veces, usará `token.json` de forma silenciosa.
