import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

async function createUserWithSameRole() {
    try {
        // 1. Consultar el perfil de rodrigomsorribes@gmail.com
        console.log('🔍 Consultando perfil de rodrigomsorribes@gmail.com...');
        const { data: existingProfile, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('email', 'rodrigomsorribes@gmail.com')
            .single();

        if (profileError) {
            console.error('❌ Error al consultar perfil:', profileError);
            return;
        }

        console.log('✅ Perfil encontrado:', existingProfile);
        console.log(`   - Email: ${existingProfile.email}`);
        console.log(`   - Nombre: ${existingProfile.full_name}`);
        console.log(`   - Rol: ${existingProfile.role}`);

        // 2. Crear el nuevo usuario en auth.users
        console.log('\n📝 Creando usuario ngonzalezcuiuli@gmail.com...');
        const { data: newUser, error: authError } = await supabase.auth.admin.createUser({
            email: 'ngonzalezcuiuli@gmail.com',
            email_confirm: true,
            password: 'TempPassword123!', // El usuario deberá cambiar esta contraseña
        });

        if (authError) {
            console.error('❌ Error al crear usuario:', authError);
            return;
        }

        console.log('✅ Usuario creado en auth.users:', newUser.user.id);

        // 3. Crear el perfil con el mismo rol
        console.log('\n📝 Creando perfil con rol:', existingProfile.role);
        const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({
                id: newUser.user.id,
                email: 'ngonzalezcuiuli@gmail.com',
                full_name: 'Nicolás González Cuiuli', // Ajusta el nombre si es necesario
                role: existingProfile.role, // Mismo rol que rodrigomsorribes
            })
            .select()
            .single();

        if (insertError) {
            console.error('❌ Error al crear perfil:', insertError);
            return;
        }

        console.log('✅ Perfil creado exitosamente:', newProfile);
        console.log('\n🎉 Usuario creado con éxito!');
        console.log(`   - Email: ${newProfile.email}`);
        console.log(`   - Nombre: ${newProfile.full_name}`);
        console.log(`   - Rol: ${newProfile.role}`);
        console.log(`   - Contraseña temporal: TempPassword123!`);
        console.log('\n⚠️  IMPORTANTE: El usuario debe cambiar su contraseña en el primer login.');

    } catch (error) {
        console.error('❌ Error general:', error);
    }
}

createUserWithSameRole();
