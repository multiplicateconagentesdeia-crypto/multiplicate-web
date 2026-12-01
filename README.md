# Multiplícate con Agentes de IA

Landing del programa **Multiplícate con Agentes de IA**: «Convierte a la IA en tu segundo empleado». Crea tu marca y tu negocio desde cero con un agente de IA: nombre, logo, empresa, correo, página web y redes sociales publicando a diario.

- Precio: **$497 MXN, pago único** (checkout en Hotmart).
- Formulario de registro de interesados que guarda en Supabase (tabla `registros`).
- Inicio de sesión con correo y con Google (Supabase Auth).
- Contacto: multiplicateconagentesdeia@gmail.com

## Desarrollo local

```bash
npm install
npm run dev
```

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores (nunca subas `.env` al repositorio):

- `VITE_SUPABASE_URL`: URL del proyecto de Supabase.
- `VITE_SUPABASE_ANON_KEY`: clave publicable (publishable) del proyecto de Supabase.

Proyecto de Supabase: `multiplicate-web` (https://fvdqvnzjgxtxxqrinvij.supabase.co), región us-east-1. Tabla `registros` (nombre, email, whatsapp, negocio, created_at) con Row Level Security: inserción pública para el formulario y lectura solo para usuarios autenticados.

## Despliegue en Vercel (siguiente paso)

1. En Vercel, importa este repositorio (`ceducaty/multiplicate-web`), rama `main`.
2. Framework: Vite. Build: `npm run build`. Output: `dist`.
3. Configura las variables de entorno `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los valores del proyecto de Supabase `multiplicate-web`.
4. Despliega y anota la URL pública.
5. En Supabase (Authentication > URL Configuration), agrega la URL de Vercel a las redirect URLs para que el inicio de sesión con Google regrese a la página.
6. Repite la prueba del formulario de registro en la URL de Vercel y verifica la fila en la tabla `registros`.

## Aviso de privacidad

Los datos del formulario se usan solo para entregar el programa, avisar de la compra y dar soporte. Los pagos son procesados por Hotmart.
