export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      app_clients: {
        Row: {
          age: number
          created_at: string
          email: string
          gender: string
          id: string
          phone: string | null
          points: number
          updated_at: string
          user_id: string | null
        }
        Insert: {
          age: number
          created_at?: string
          email: string
          gender?: string
          id?: string
          phone?: string | null
          points?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          age?: number
          created_at?: string
          email?: string
          gender?: string
          id?: string
          phone?: string | null
          points?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      apps: {
        Row: {
          background_url: string | null
          created_at: string
          description: string | null
          id: string
          login_type: string
          logo_url: string | null
          name: string
          primary_color: string
          show_progress: boolean
          status: string
          support_email: string | null
          support_knowledge: string | null
          support_phone: string | null
          support_whatsapp: string | null
          updated_at: string
          user_id: string
          visual_style: string
          welcome_text: string
        }
        Insert: {
          background_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          login_type?: string
          logo_url?: string | null
          name?: string
          primary_color?: string
          show_progress?: boolean
          status?: string
          support_email?: string | null
          support_knowledge?: string | null
          support_phone?: string | null
          support_whatsapp?: string | null
          updated_at?: string
          user_id: string
          visual_style?: string
          welcome_text?: string
        }
        Update: {
          background_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          login_type?: string
          logo_url?: string | null
          name?: string
          primary_color?: string
          show_progress?: boolean
          status?: string
          support_email?: string | null
          support_knowledge?: string | null
          support_phone?: string | null
          support_whatsapp?: string | null
          updated_at?: string
          user_id?: string
          visual_style?: string
          welcome_text?: string
        }
        Relationships: []
      }
      banners: {
        Row: {
          app_id: string
          created_at: string
          id: string
          image_url: string
          is_active: boolean
          link_url: string | null
          sort_order: number
          user_id: string
        }
        Insert: {
          app_id: string
          created_at?: string
          id?: string
          image_url: string
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          user_id: string
        }
        Update: {
          app_id?: string
          created_at?: string
          id?: string
          image_url?: string
          is_active?: boolean
          link_url?: string | null
          sort_order?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "banners_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          app_id: string | null
          content: string
          created_at: string
          id: string
          user_id: string | null
        }
        Insert: {
          app_id?: string | null
          content: string
          created_at?: string
          id?: string
          user_id?: string | null
        }
        Update: {
          app_id?: string | null
          content?: string
          created_at?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      imc_records: {
        Row: {
          age: number | null
          category: string
          client_id: string
          created_at: string
          goal: string | null
          height_cm: number
          id: string
          imc: number
          meal_plan: string
          sex: string | null
          weight_kg: number
        }
        Insert: {
          age?: number | null
          category: string
          client_id: string
          created_at?: string
          goal?: string | null
          height_cm: number
          id?: string
          imc: number
          meal_plan: string
          sex?: string | null
          weight_kg: number
        }
        Update: {
          age?: number | null
          category?: string
          client_id?: string
          created_at?: string
          goal?: string | null
          height_cm?: number
          id?: string
          imc?: number
          meal_plan?: string
          sex?: string | null
          weight_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "imc_records_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "app_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_settings: {
        Row: {
          created_at: string | null
          credentials: Json | null
          id: string
          integration_name: string
          is_active: boolean | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          credentials?: Json | null
          id?: string
          integration_name: string
          is_active?: boolean | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          credentials?: Json | null
          id?: string
          integration_name?: string
          is_active?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      lessons: {
        Row: {
          content_text: string | null
          content_type: string
          content_url: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          is_published: boolean
          module_id: string
          sort_order: number
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content_text?: string | null
          content_type?: string
          content_url?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_published?: boolean
          module_id: string
          sort_order?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content_text?: string | null
          content_type?: string
          content_url?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_published?: boolean
          module_id?: string
          sort_order?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
        ]
      }
      modules: {
        Row: {
          content_html: string | null
          content_type: string
          content_url: string | null
          cover_url: string | null
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          open_directly: boolean
          product_id: string
          release_type: string
          release_value: string | null
          sort_order: number
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content_html?: string | null
          content_type?: string
          content_url?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          open_directly?: boolean
          product_id: string
          release_type?: string
          release_value?: string | null
          sort_order?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content_html?: string | null
          content_type?: string
          content_url?: string | null
          cover_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          open_directly?: boolean
          product_id?: string
          release_type?: string
          release_value?: string | null
          sort_order?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "modules_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_purchases: {
        Row: {
          amount: number | null
          client_id: string
          created_at: string
          id: string
          product_id: string
          status: string
          stripe_session_id: string | null
          updated_at: string
        }
        Insert: {
          amount?: number | null
          client_id: string
          created_at?: string
          id?: string
          product_id: string
          status?: string
          stripe_session_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number | null
          client_id?: string
          created_at?: string
          id?: string
          product_id?: string
          status?: string
          stripe_session_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_purchases_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "app_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_purchases_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          app_id: string
          column_count: number
          cover_url: string | null
          created_at: string
          description: string | null
          external_product_id: string | null
          hidden_name: boolean
          id: string
          is_published: boolean
          logo_locked_url: string | null
          logo_unlocked_url: string | null
          name: string
          offer_type: string
          old_price: number | null
          price: number | null
          promo_badge: string | null
          recurring: boolean
          redirect_to_sales: boolean
          release_type: string
          release_value: string | null
          sales_page_url: string | null
          section_id: string | null
          sort_order: number
          stripe_price_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          app_id: string
          column_count?: number
          cover_url?: string | null
          created_at?: string
          description?: string | null
          external_product_id?: string | null
          hidden_name?: boolean
          id?: string
          is_published?: boolean
          logo_locked_url?: string | null
          logo_unlocked_url?: string | null
          name: string
          offer_type?: string
          old_price?: number | null
          price?: number | null
          promo_badge?: string | null
          recurring?: boolean
          redirect_to_sales?: boolean
          release_type?: string
          release_value?: string | null
          sales_page_url?: string | null
          section_id?: string | null
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          app_id?: string
          column_count?: number
          cover_url?: string | null
          created_at?: string
          description?: string | null
          external_product_id?: string | null
          hidden_name?: boolean
          id?: string
          is_published?: boolean
          logo_locked_url?: string | null
          logo_unlocked_url?: string | null
          name?: string
          offer_type?: string
          old_price?: number | null
          price?: number | null
          promo_badge?: string | null
          recurring?: boolean
          redirect_to_sales?: boolean
          release_type?: string
          release_value?: string | null
          sales_page_url?: string | null
          section_id?: string | null
          sort_order?: number
          stripe_price_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["id"]
          },
        ]
      }
      professionals: {
        Row: {
          activity: string
          address: string | null
          bio: string | null
          category: Database["public"]["Enums"]["professional_category"]
          city: string | null
          created_at: string
          email: string | null
          id: string
          instagram: string | null
          name: string
          owner_user_id: string | null
          photo_url: string | null
          state: string | null
          updated_at: string
          website: string | null
          whatsapp: string
        }
        Insert: {
          activity: string
          address?: string | null
          bio?: string | null
          category: Database["public"]["Enums"]["professional_category"]
          city?: string | null
          created_at?: string
          email?: string | null
          id?: string
          instagram?: string | null
          name: string
          owner_user_id?: string | null
          photo_url?: string | null
          state?: string | null
          updated_at?: string
          website?: string | null
          whatsapp: string
        }
        Update: {
          activity?: string
          address?: string | null
          bio?: string | null
          category?: Database["public"]["Enums"]["professional_category"]
          city?: string | null
          created_at?: string
          email?: string | null
          id?: string
          instagram?: string | null
          name?: string
          owner_user_id?: string | null
          photo_url?: string | null
          state?: string | null
          updated_at?: string
          website?: string | null
          whatsapp?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      quiz_questions: {
        Row: {
          app_id: string | null
          created_at: string | null
          id: string
          is_published: boolean | null
          options: Json | null
          question: string
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          app_id?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          options?: Json | null
          question: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          app_id?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          options?: Json | null
          question?: string
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_modules: {
        Row: {
          client_email: string
          created_at: string
          id: string
          module_id: string
          user_id: string | null
        }
        Insert: {
          client_email: string
          created_at?: string
          id?: string
          module_id: string
          user_id?: string | null
        }
        Update: {
          client_email?: string
          created_at?: string
          id?: string
          module_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "saved_modules_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "modules"
            referencedColumns: ["id"]
          },
        ]
      }
      sections: {
        Row: {
          app_id: string
          created_at: string
          id: string
          is_active: boolean
          is_premium: boolean
          sort_order: number
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          app_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_premium?: boolean
          sort_order?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          app_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_premium?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sections_app_id_fkey"
            columns: ["app_id"]
            isOneToOne: false
            referencedRelation: "apps"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          client_id: string
          created_at: string
          current_period_end: string | null
          id: string
          product_id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string
          updated_at: string
        }
        Insert: {
          client_id: string
          created_at?: string
          current_period_end?: string | null
          id?: string
          product_id: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          current_period_end?: string | null
          id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "app_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      professional_category: "fisica" | "mental" | "espiritual"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      professional_category: ["fisica", "mental", "espiritual"],
    },
  },
} as const
