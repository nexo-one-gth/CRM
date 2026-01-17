#!/bin/bash

# Script para aplicar migraciones a Supabase
# Este script te guiará paso a paso para aplicar las migraciones a tu base de datos

echo "🚀 Aplicador de Migraciones de Supabase"
echo "========================================"
echo ""

# Colores para mejor visualización
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que estamos en el directorio correcto
if [ ! -f "supabase/config.toml" ]; then
    echo "❌ Error: No se encontró supabase/config.toml"
    echo "   Asegúrate de ejecutar este script desde la raíz del proyecto"
    exit 1
fi

echo "${BLUE}Paso 1: Autenticación${NC}"
echo "-----------------------------------"
echo "Necesitas un Access Token de Supabase."
echo ""
echo "1. Ve a: https://supabase.com/dashboard/account/tokens"
echo "2. Haz clic en 'Generate New Token'"
echo "3. Dale un nombre (ej: 'CRM CLI Token')"
echo "4. Copia el token generado"
echo ""
echo "Presiona Enter cuando tengas tu token listo..."
read -r

echo ""
echo "Ejecutando: npx supabase login"
npx supabase login

if [ $? -ne 0 ]; then
    echo ""
    echo "${YELLOW}⚠️  Si el login falló, puedes aplicar las migraciones manualmente:${NC}"
    echo "   1. Ve a: https://supabase.com/dashboard/project/xcdlavjfosbjvjglrazr/sql/new"
    echo "   2. Copia y pega el contenido de supabase/migrations/001_initial_schema.sql"
    echo "   3. Haz clic en 'Run'"
    echo "   4. Repite con supabase/migrations/002_rls_policies.sql"
    exit 1
fi

echo ""
echo "${BLUE}Paso 2: Vincular Proyecto${NC}"
echo "-----------------------------------"
echo "Ahora vamos a vincular tu proyecto local con Supabase."
echo "Te pedirá la contraseña de tu base de datos."
echo ""
echo "Ejecutando: npx supabase link --project-ref xcdlavjfosbjvjglrazr"
npx supabase link --project-ref xcdlavjfosbjvjglrazr

if [ $? -ne 0 ]; then
    echo ""
    echo "${YELLOW}⚠️  Si el link falló, verifica:${NC}"
    echo "   - Que estés autenticado correctamente"
    echo "   - Que la contraseña de la base de datos sea correcta"
    exit 1
fi

echo ""
echo "${BLUE}Paso 3: Aplicar Migraciones${NC}"
echo "-----------------------------------"
echo "Ahora vamos a aplicar las migraciones a tu base de datos remota."
echo ""
echo "Ejecutando: npx supabase db push"
npx supabase db push

if [ $? -ne 0 ]; then
    echo ""
    echo "${YELLOW}⚠️  Error al aplicar las migraciones${NC}"
    exit 1
fi

echo ""
echo "${GREEN}✅ ¡Migraciones aplicadas exitosamente!${NC}"
echo ""
echo "${BLUE}Paso 4 (Opcional): Generar Tipos TypeScript${NC}"
echo "-----------------------------------"
echo "¿Quieres generar los tipos TypeScript desde tu base de datos? (s/n)"
read -r response

if [[ "$response" =~ ^([sS][iI]|[sS])$ ]]; then
    echo ""
    echo "Ejecutando: npx supabase gen types typescript --project-id xcdlavjfosbjvjglrazr > src/types/database.ts"
    npx supabase gen types typescript --project-id xcdlavjfosbjvjglrazr > src/types/database.ts
    echo "${GREEN}✅ Tipos TypeScript generados en src/types/database.ts${NC}"
fi

echo ""
echo "${GREEN}🎉 ¡Todo listo!${NC}"
echo ""
echo "Verifica que las tablas se crearon correctamente en:"
echo "https://supabase.com/dashboard/project/xcdlavjfosbjvjglrazr/editor"
echo ""
echo "Deberías ver las siguientes tablas:"
echo "  ✅ profiles"
echo "  ✅ pipeline_stages (con 7 etapas)"
echo "  ✅ leads"
echo "  ✅ clients"
echo "  ✅ activities"
echo "  ✅ notes"
echo ""
echo "Ahora puedes ejecutar: npm run dev"
