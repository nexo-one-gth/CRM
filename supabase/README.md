# CRM Database Setup Instructions

This directory contains SQL migration files for setting up the Supabase database.

## How to Apply Migrations

### Option 1: Using Supabase Dashboard (Recommended for this project)

1. Go to your Supabase project: https://supabase.com/dashboard/project/ksyijeoqkvynbuhtnwaa
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the contents of `001_initial_schema.sql`
5. Click **Run** to execute
6. Create another new query
7. Copy and paste the contents of `002_rls_policies.sql`
8. Click **Run** to execute

### Option 2: Using Supabase CLI (Alternative)

```bash
# Install Supabase CLI if you haven't
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref ksyijeoqkvynbuhtnwaa

# Push migrations
supabase db push
```

## Migration Files

- **001_initial_schema.sql**: Creates all tables (profiles, pipeline_stages, leads, clients, activities, notes) with indexes and triggers
- **002_rls_policies.sql**: Sets up Row Level Security policies for data access control

## Default Pipeline Stages

The migration creates these stages in order:
1. Primer Contacto (Blue)
2. Segundo Contacto (Purple)
3. Cotización (Orange)
4. Seguimiento (Green)
5. Cierre (Pink)
6. Ganado (Green)
7. Perdido (Red)
