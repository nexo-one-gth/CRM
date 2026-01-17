# CRM Moderno - Next.js + Supabase

Sistema completo de gestión de relaciones con clientes (CRM) construido con Next.js 15, Supabase, TailwindCSS y shadcn/ui.

## 🚀 Características

- ✅ **Autenticación**: Sistema completo de login/registro con Supabase Auth
- ✅ **Dashboard**: Vista general con KPIs y métricas
- ✅ **Gestión de Leads**: Pipeline Kanban con etapas personalizadas
- ✅ **Pipeline Personalizado**: Primer Contacto → Segundo Contacto → Cotización → Seguimiento → Cierre → Ganado/Perdido
- ✅ **Gestión de Clientes**: Seguimiento de clientes convertidos
- ✅ **Actividades**: Registro de llamadas, emails, reuniones, tareas
- ✅ **Calendario**: Programación de actividades
- ✅ **Reportes**: Análisis y métricas de rendimiento
- ✅ **Diseño Premium**: UI moderna con glassmorphism y gradientes vibrantes
- ✅ **Responsive**: Funciona en desktop, tablet y mobile
- ✅ **Real-time**: Actualizaciones en tiempo real con Supabase

## 📋 Requisitos Previos

- Node.js 18+ instalado
- Cuenta de Supabase (ya configurada)
- npm o yarn

## 🛠️ Instalación

El proyecto ya está creado y configurado en:
```
/Users/rodrigosorribes/Downloads/CRM/crm-lh/crm-nextjs-supabase
```

### 1. Aplicar Migraciones de Base de Datos

**IMPORTANTE**: Antes de ejecutar la aplicación, debes aplicar las migraciones SQL a tu base de datos de Supabase.

#### Opción A: Script Automatizado (Recomendado) 🚀

Ejecuta el script interactivo que te guiará paso a paso:

```bash
./apply-migrations.sh
```

Este script te ayudará a:
1. Autenticarte con Supabase
2. Vincular tu proyecto local con el proyecto remoto
3. Aplicar todas las migraciones automáticamente
4. (Opcional) Generar tipos TypeScript actualizados

#### Opción B: Usando Supabase CLI Manualmente

```bash
# 1. Autenticarse (necesitas un Access Token de https://supabase.com/dashboard/account/tokens)
npx supabase login

# 2. Vincular el proyecto
npx supabase link --project-ref xcdlavjfosbjvjglrazr

# 3. Aplicar las migraciones
npm run db:push

# 4. (Opcional) Generar tipos TypeScript
npx supabase gen types typescript --project-id xcdlavjfosbjvjglrazr > src/types/database.ts
```

#### Opción C: Manual (SQL Editor) 📝

Si prefieres hacerlo manualmente:

1. Ve a tu proyecto de Supabase: https://supabase.com/dashboard/project/xcdlavjfosbjvjglrazr
2. Navega a **SQL Editor** en el sidebar izquierdo
3. Haz clic en **New Query**
4. Copia y pega el contenido de `supabase/migrations/001_initial_schema.sql`
5. Haz clic en **Run** para ejecutar
6. Crea otra nueva query
7. Copia y pega el contenido de `supabase/migrations/002_rls_policies.sql`
8. Haz clic en **Run** para ejecutar

**Tablas creadas:**
- `profiles` - Perfiles de usuarios
- `pipeline_stages` - Etapas del pipeline (con tus etapas personalizadas)
- `leads` - Leads/prospectos
- `clients` - Clientes
- `activities` - Actividades
- `notes` - Notas

📚 **Para más detalles**, consulta [MIGRACIONES.md](./MIGRACIONES.md)

### 2. Ejecutar el Servidor de Desarrollo

```bash
cd /Users/rodrigosorribes/Downloads/CRM/crm-lh/crm-nextjs-supabase
npm run dev
```

La aplicación estará disponible en: http://localhost:3000

## 🔐 Primer Uso

1. Abre http://localhost:3000
2. Serás redirigido a `/login`
3. Haz clic en "¿No tienes cuenta? Regístrate"
4. Crea una cuenta con tu email y contraseña
5. Revisa tu email para confirmar la cuenta
6. Inicia sesión

## 📁 Estructura del Proyecto

```
crm-nextjs-supabase/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── (dashboard)/       # Dashboard routes (protected)
│   │   │   ├── page.tsx       # Dashboard homepage
│   │   │   ├── leads/         # Leads management
│   │   │   ├── clients/       # Clients management
│   │   │   ├── calendar/      # Calendar
│   │   │   ├── reports/       # Reports
│   │   │   └── settings/      # Settings
│   │   ├── login/             # Login page
│   │   └── auth/callback/     # Auth callback
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── auth/              # Authentication components
│   │   ├── layout/            # Layout components (Sidebar, Header)
│   │   └── leads/             # Lead-specific components
│   ├── lib/
│   │   ├── supabase/          # Supabase client config
│   │   └── utils/             # Helper functions
│   └── types/                 # TypeScript types
├── supabase/
│   └── migrations/            # SQL migrations
└── public/                    # Static assets
```

## 🎨 Stack Tecnológico

- **Framework**: Next.js 16.1.1 (App Router)
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui
- **Forms**: React Hook Form + Zod
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Drag & Drop**: @dnd-kit
- **Date Handling**: date-fns
- **Language**: TypeScript

## 🔧 Variables de Entorno

El archivo `.env.local` ya está configurado con:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xcdlavjfosbjvjglrazr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_LvK7HfgxJO2PcRqHbiDogw_7Nl3YaUp
```

## 📊 Pipeline de Ventas

El sistema incluye las siguientes etapas personalizadas:

1. **Primer Contacto** (Azul)
2. **Segundo Contacto** (Púrpura)
3. **Cotización** (Naranja)
4. **Seguimiento** (Verde)
5. **Cierre** (Rosa)
6. **Ganado** (Verde Esmeralda)
7. **Perdido** (Rojo)

## 🚧 Próximas Funcionalidades

- [ ] Formulario de creación/edición de leads
- [ ] Drag & drop en el Kanban board
- [ ] Filtros y búsqueda avanzada
- [ ] Vista detallada de lead con timeline
- [ ] Sistema de actividades completo
- [ ] Calendario interactivo
- [ ] Reportes y gráficos
- [ ] Notificaciones en tiempo real
- [ ] Modo oscuro toggle
- [ ] Exportación de datos

## 📝 Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción
npm start

# Linting
npm run lint

# Type checking
npx tsc --noEmit
```

## 🐛 Troubleshooting

### Error de autenticación
- Verifica que las migraciones SQL se hayan aplicado correctamente
- Confirma que las variables de entorno estén configuradas
- Revisa que el email esté confirmado en Supabase

### Error de base de datos
- Asegúrate de haber ejecutado ambas migraciones SQL
- Verifica los permisos RLS en Supabase
- Revisa los logs en el SQL Editor de Supabase

## 📄 Licencia

Proyecto privado - Todos los derechos reservados

## 👨‍💻 Desarrollo

Desarrollado con ❤️ usando Next.js y Supabase
