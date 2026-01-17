# Guía de Migraciones con Supabase CLI

## ✅ Configuración Completada

El Supabase CLI ya está instalado y configurado en tu proyecto. Se han agregado los siguientes scripts útiles:

```bash
npm run supabase      # Ejecutar comandos de Supabase CLI
npm run db:push       # Aplicar migraciones a la base de datos remota
npm run db:pull       # Descargar el esquema de la base de datos remota
npm run db:reset      # Resetear la base de datos local
npm run db:types      # Generar tipos TypeScript desde la base de datos
```

## 🔐 Paso 1: Obtener tu Access Token

Para aplicar las migraciones a tu proyecto de Supabase, necesitas autenticarte:

1. Ve a: https://supabase.com/dashboard/account/tokens
2. Haz clic en "Generate New Token"
3. Dale un nombre descriptivo (ej: "CRM CLI Token")
4. Copia el token generado

## 🚀 Paso 2: Aplicar las Migraciones

Tienes **dos opciones** para aplicar tus migraciones:

### Opción A: Usando el CLI (Recomendado) 🎯

1. **Autenticarse con Supabase:**
   ```bash
   npx supabase login
   ```
   Pega tu access token cuando te lo pida.

2. **Vincular tu proyecto:**
   ```bash
   npx supabase link --project-ref xcdlavjfosbjvjglrazr
   ```
   Te pedirá la contraseña de tu base de datos (la que configuraste al crear el proyecto).

3. **Aplicar las migraciones:**
   ```bash
   npm run db:push
   ```
   
   Esto aplicará automáticamente todos los archivos en `supabase/migrations/` a tu base de datos remota.

### Opción B: Manual (SQL Editor) 📝

Si prefieres hacerlo manualmente o tienes problemas con el CLI:

1. Ve a: https://supabase.com/dashboard/project/xcdlavjfosbjvjglrazr/sql/new
2. Abre `supabase/migrations/001_initial_schema.sql`
3. Copia todo el contenido y pégalo en el SQL Editor
4. Haz clic en "Run"
5. Repite con `supabase/migrations/002_rls_policies.sql`

## 📊 Verificar que las Migraciones se Aplicaron

Después de aplicar las migraciones, verifica que todo esté correcto:

1. Ve a: https://supabase.com/dashboard/project/xcdlavjfosbjvjglrazr/editor
2. Deberías ver las siguientes tablas:
   - ✅ `profiles`
   - ✅ `pipeline_stages` (con 7 etapas pre-cargadas)
   - ✅ `leads`
   - ✅ `clients`
   - ✅ `activities`
   - ✅ `notes`

## 🔄 Generar Tipos TypeScript

Una vez aplicadas las migraciones, genera los tipos TypeScript actualizados:

```bash
npx supabase gen types typescript --project-id xcdlavjfosbjvjglrazr > src/types/database.ts
```

Esto actualizará automáticamente tus tipos TypeScript basándose en el esquema real de tu base de datos.

## 📝 Crear Nuevas Migraciones

Cuando necesites hacer cambios en la base de datos:

```bash
npx supabase migration new nombre_de_la_migracion
```

Esto creará un nuevo archivo en `supabase/migrations/` donde puedes escribir tu SQL.

## 🛠️ Comandos Útiles

```bash
# Ver el estado de las migraciones
npx supabase migration list

# Aplicar migraciones pendientes
npm run db:push

# Descargar cambios del servidor
npm run db:pull

# Ver diferencias entre local y remoto
npx supabase db diff

# Generar tipos TypeScript
npx supabase gen types typescript --project-id xcdlavjfosbjvjglrazr > src/types/database.ts
```

## 🎯 Próximos Pasos

1. ✅ Aplicar las migraciones (Opción A o B)
2. ✅ Verificar que las tablas se crearon correctamente
3. ✅ Generar los tipos TypeScript actualizados
4. ✅ Ejecutar `npm run dev` y probar la aplicación

## ⚠️ Troubleshooting

### Error: "Project not linked"
Ejecuta: `npx supabase link --project-ref xcdlavjfosbjvjglrazr`

### Error: "Invalid access token"
Genera un nuevo token en: https://supabase.com/dashboard/account/tokens

### Error: "Database password required"
Usa la contraseña que configuraste al crear tu proyecto de Supabase.

## 📚 Recursos

- [Documentación de Supabase CLI](https://supabase.com/docs/guides/cli)
- [Guía de Migraciones](https://supabase.com/docs/guides/cli/local-development#database-migrations)
- [Tu Proyecto en Supabase](https://supabase.com/dashboard/project/xcdlavjfosbjvjglrazr)
