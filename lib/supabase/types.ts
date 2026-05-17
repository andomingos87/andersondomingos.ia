/**
 * Tipos do banco — gerados manualmente.
 *
 * Para regenerar a partir do schema real:
 *   pnpm dlx supabase gen types typescript --project-id <id> > lib/supabase/types.ts
 */

export type Tier = "free" | "premium";

export type PurchaseStatus =
  | "approved"
  | "pending"
  | "rejected"
  | "cancelled"
  | "refunded";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          access_tier: Tier;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          access_tier?: Tier;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          access_tier?: Tier;
          created_at?: string;
        };
        Relationships: [];
      };
      purchases: {
        Row: {
          id: string;
          user_id: string;
          mp_payment_id: string;
          mp_preference_id: string | null;
          amount: number;
          status: PurchaseStatus;
          raw_payload: unknown | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          mp_payment_id: string;
          mp_preference_id?: string | null;
          amount: number;
          status: PurchaseStatus;
          raw_payload?: unknown | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          mp_payment_id?: string;
          mp_preference_id?: string | null;
          amount?: number;
          status?: PurchaseStatus;
          raw_payload?: unknown | null;
          created_at?: string;
        };
        Relationships: [];
      };
      prompts: {
        Row: {
          id: string;
          title: string;
          body: string;
          tier: Tier;
          preview_image_path: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          body: string;
          tier: Tier;
          preview_image_path?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          body?: string;
          tier?: Tier;
          preview_image_path?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
