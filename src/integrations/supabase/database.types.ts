// Types for the existing "ShubVer Labs CRM" Supabase project.
// Schema is owned by the database — do not change it from the app.

export type BusinessDiscoveryRow = {
  id: string;
  created_at: string;
  business_type: string | null;
  has_website: string | null;
  primary_goal: string | null;
  timeline: string | null;
  message: string | null;
  budget: string | null;
  referral_source: string | null;
  full_name: string | null;
  business_name: string | null;
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  status: string | null;
  notes: string | null;
}

export type BusinessDiscoveryInsert = {
  id?: string;
  created_at?: string;
  business_type?: string | null;
  has_website?: string | null;
  primary_goal?: string | null;
  timeline?: string | null;
  message?: string | null;
  budget?: string | null;
  referral_source?: string | null;
  full_name?: string | null;
  business_name?: string | null;
  email?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  status?: string | null;
  notes?: string | null;
}

export type Database = {
  public: {
    Tables: {
      business_discovery: {
        Row: BusinessDiscoveryRow;
        Insert: BusinessDiscoveryInsert;
        Update: BusinessDiscoveryInsert;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}
