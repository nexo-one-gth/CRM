export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string
                    full_name: string | null
                    avatar_url: string | null
                    role: 'admin' | 'manager' | 'sales'
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    email: string
                    full_name?: string | null
                    avatar_url?: string | null
                    role?: 'admin' | 'manager' | 'sales'
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    email?: string
                    full_name?: string | null
                    avatar_url?: string | null
                    role?: 'admin' | 'manager' | 'sales'
                    created_at?: string
                    updated_at?: string
                }
            }
            pipeline_stages: {
                Row: {
                    id: string
                    name: string
                    order: number
                    color: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    order: number
                    color: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    order?: number
                    color?: string
                    created_at?: string
                }
            }
            leads: {
                Row: {
                    id: string
                    first_name: string
                    last_name: string
                    dni: string | null
                    phone: string
                    phone_alt: string | null
                    email: string | null
                    address_street: string | null
                    address_city: string | null
                    address_state: string | null
                    address_zip: string | null
                    campaign: string | null
                    source: string | null
                    stage_id: string
                    assigned_to: string | null
                    estimated_value: number | null
                    priority: 'low' | 'medium' | 'high'
                    notes: string | null
                    created_at: string
                    updated_at: string
                    deleted_at: string | null
                }
                Insert: {
                    id?: string
                    first_name: string
                    last_name: string
                    dni?: string | null
                    phone: string
                    phone_alt?: string | null
                    email?: string | null
                    address_street?: string | null
                    address_city?: string | null
                    address_state?: string | null
                    address_zip?: string | null
                    campaign?: string | null
                    source?: string | null
                    stage_id: string
                    assigned_to?: string | null
                    estimated_value?: number | null
                    priority?: 'low' | 'medium' | 'high'
                    notes?: string | null
                    created_at?: string
                    updated_at?: string
                    deleted_at?: string | null
                }
                Update: {
                    id?: string
                    first_name?: string
                    last_name?: string
                    dni?: string | null
                    phone?: string
                    phone_alt?: string | null
                    email?: string | null
                    address_street?: string | null
                    address_city?: string | null
                    address_state?: string | null
                    address_zip?: string | null
                    campaign?: string | null
                    source?: string | null
                    stage_id?: string
                    assigned_to?: string | null
                    estimated_value?: number | null
                    priority?: 'low' | 'medium' | 'high'
                    notes?: string | null
                    created_at?: string
                    updated_at?: string
                    deleted_at?: string | null
                }
            }
            clients: {
                Row: {
                    id: string
                    lead_id: string | null
                    first_name: string
                    last_name: string
                    dni: string | null
                    phone: string
                    phone_alt: string | null
                    email: string | null
                    address_street: string | null
                    address_city: string | null
                    address_state: string | null
                    address_zip: string | null
                    total_value: number
                    assigned_to: string | null
                    notes: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    lead_id?: string | null
                    first_name: string
                    last_name: string
                    dni?: string | null
                    phone: string
                    phone_alt?: string | null
                    email?: string | null
                    address_street?: string | null
                    address_city?: string | null
                    address_state?: string | null
                    address_zip?: string | null
                    total_value?: number
                    assigned_to?: string | null
                    notes?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    lead_id?: string | null
                    first_name?: string
                    last_name?: string
                    dni?: string | null
                    phone?: string
                    phone_alt?: string | null
                    email?: string | null
                    address_street?: string | null
                    address_city?: string | null
                    address_state?: string | null
                    address_zip?: string | null
                    total_value?: number
                    assigned_to?: string | null
                    notes?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            activities: {
                Row: {
                    id: string
                    type: 'call' | 'email' | 'meeting' | 'task' | 'note'
                    title: string
                    description: string | null
                    lead_id: string | null
                    client_id: string | null
                    user_id: string
                    scheduled_at: string | null
                    completed_at: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    type: 'call' | 'email' | 'meeting' | 'task' | 'note'
                    title: string
                    description?: string | null
                    lead_id?: string | null
                    client_id?: string | null
                    user_id: string
                    scheduled_at?: string | null
                    completed_at?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    type?: 'call' | 'email' | 'meeting' | 'task' | 'note'
                    title?: string
                    description?: string | null
                    lead_id?: string | null
                    client_id?: string | null
                    user_id?: string
                    scheduled_at?: string | null
                    completed_at?: string | null
                    created_at?: string
                }
            }
            notes: {
                Row: {
                    id: string
                    content: string
                    lead_id: string | null
                    client_id: string | null
                    user_id: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    content: string
                    lead_id?: string | null
                    client_id?: string | null
                    user_id: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    content?: string
                    lead_id?: string | null
                    client_id?: string | null
                    user_id?: string
                    created_at?: string
                }
            }
        }
    }
}
