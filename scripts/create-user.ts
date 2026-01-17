import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

async function createInitialUsers() {
    const usersToCreate = [
        { email: 'rodrigomsorribes@gmail.com', role: 'admin', fullName: 'Rodrigo Sorribes' },
        { email: 'ngonzalezcuiuli@gmail.com', role: 'admin', fullName: 'Nicolás González Cuiuli' }
    ];

    console.log(`🚀 Iniciando creación de ${usersToCreate.length} usuarios en el proyecto ${supabaseUrl}...`);

    for (const userEntry of usersToCreate) {
        try {
            console.log(`\n--- Procesando: ${userEntry.email} ---`);

            // 1. Crear usuario en Auth
            console.log('📝 Creando en auth.users...');
            const { data: authData, error: authError } = await supabase.auth.admin.createUser({
                email: userEntry.email,
                email_confirm: true,
                password: 'TempPassword123!',
                user_metadata: { full_name: userEntry.fullName }
            });

            if (authError) {
                if (authError.message.includes('already registered')) {
                    console.log('⚠️ El usuario ya existe en auth.users');
                } else {
                    console.error('❌ Error en auth:', authError.message);
                    continue;
                }
            }

            const userId = authData.user?.id;
            if (!userId) {
                // Si el usuario ya existe, necesitamos obtener su ID
                const { data: listData, error: listError } = await supabase.auth.admin.listUsers();
                const existingUser = listData?.users.find(u => u.email === userEntry.email);
                if (existingUser) {
                    console.log('✅ ID obtenido de usuario existente:', existingUser.id);
                    await updateProfile(existingUser.id, userEntry.email, userEntry.role, userEntry.fullName);
                } else {
                    console.error('❌ No se pudo obtener el ID del usuario');
                    continue;
                }
            } else {
                console.log('✅ Usuario creado en auth:', userId);
                await updateProfile(userId, userEntry.email, userEntry.role, userEntry.fullName);
            }

        } catch (err) {
            console.error('❌ Error inseperado:', err);
        }
    }
    console.log('\n🎉 Proceso finalizado.');
}

async function updateProfile(id: string, email: string, role: string, fullName: string) {
    console.log(`📝 Actualizando perfil en tabla profiles (Rol: ${role})...`);
    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .upsert({
            id: id,
            email: email,
            full_name: fullName,
            role: role,
            updated_at: new Date().toISOString()
        })
        .select()
        .single();

    if (profileError) {
        console.error('❌ Error al actualizar perfil:', profileError.message);
    } else {
        console.log('✅ Perfil configurado exitosamente:', profile.email, `(${profile.role})`);
    }
}

createInitialUsers();
