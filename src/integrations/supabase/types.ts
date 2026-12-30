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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      admin_logs: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          entity_id: string | null
          entity_table: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_table?: string | null
          id?: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_table?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      articles: {
        Row: {
          author_id: string | null
          category: string
          created_at: string
          difficulty: string | null
          id: string
          is_featured: boolean
          published_at: string | null
          reading_minutes: number | null
          slug: string
          sort_order: number
          status: Database["public"]["Enums"]["article_status"]
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category: string
          created_at?: string
          difficulty?: string | null
          id?: string
          is_featured?: boolean
          published_at?: string | null
          reading_minutes?: number | null
          slug: string
          sort_order?: number
          status?: Database["public"]["Enums"]["article_status"]
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          category?: string
          created_at?: string
          difficulty?: string | null
          id?: string
          is_featured?: boolean
          published_at?: string | null
          reading_minutes?: number | null
          slug?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["article_status"]
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "articles_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          accepts_exhibitors: boolean
          capacity_limit: number | null
          created_at: string
          created_by: string | null
          date_note: string | null
          description: string | null
          ends_at: string | null
          event_type: Database["public"]["Enums"]["event_type"]
          id: string
          location: string | null
          registration_closes_at: string | null
          registration_enabled: boolean
          registration_opens_at: string | null
          requires_guardian_authorization: boolean
          school_id: string | null
          settings: NonNullable<Json>
          slug: string
          starts_at: string | null
          status: Database["public"]["Enums"]["event_status"]
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepts_exhibitors?: boolean
          capacity_limit?: number | null
          created_at?: string
          created_by?: string | null
          date_note?: string | null
          description?: string | null
          ends_at?: string | null
          event_type?: Database["public"]["Enums"]["event_type"]
          id?: string
          location?: string | null
          registration_closes_at?: string | null
          registration_enabled?: boolean
          registration_opens_at?: string | null
          requires_guardian_authorization?: boolean
          school_id?: string | null
          settings?: NonNullable<Json>
          slug: string
          starts_at?: string | null
          status?: Database["public"]["Enums"]["event_status"]
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          accepts_exhibitors?: boolean
          capacity_limit?: number | null
          created_at?: string
          created_by?: string | null
          date_note?: string | null
          description?: string | null
          ends_at?: string | null
          event_type?: Database["public"]["Enums"]["event_type"]
          id?: string
          location?: string | null
          registration_closes_at?: string | null
          registration_enabled?: boolean
          registration_opens_at?: string | null
          requires_guardian_authorization?: boolean
          school_id?: string | null
          settings?: NonNullable<Json>
          slug?: string
          starts_at?: string | null
          status?: Database["public"]["Enums"]["event_status"]
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      exhibitor_requests: {
        Row: {
          admin_notes: string | null
          contact_email: string | null
          contact_name: string
          contact_phone: string | null
          contact_role: string | null
          created_at: string
          event_id: string | null
          exhibitor_type: string | null
          id: string
          organization_name: string
          project_description: string | null
          project_title: string | null
          requirements: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          school_id: string | null
          status: Database["public"]["Enums"]["request_status"]
          stem_area: string | null
          submission_id: string
          team_size: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          contact_email?: string | null
          contact_name: string
          contact_phone?: string | null
          contact_role?: string | null
          created_at?: string
          event_id?: string | null
          exhibitor_type?: string | null
          id?: string
          organization_name: string
          project_description?: string | null
          project_title?: string | null
          requirements?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_id?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          stem_area?: string | null
          submission_id: string
          team_size?: number | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          contact_email?: string | null
          contact_name?: string
          contact_phone?: string | null
          contact_role?: string | null
          created_at?: string
          event_id?: string | null
          exhibitor_type?: string | null
          id?: string
          organization_name?: string
          project_description?: string | null
          project_title?: string | null
          requirements?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          school_id?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          stem_area?: string | null
          submission_id?: string
          team_size?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "exhibitor_requests_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exhibitor_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exhibitor_requests_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      registrations: {
        Row: {
          cancelled_at: string | null
          confirmed_at: string
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          data_consent: boolean
          event_id: string
          grade_level: string | null
          id: string
          notes: string | null
          participant_full_name: string
          participant_type: string
          school_id: string | null
          school_name: string | null
          status: Database["public"]["Enums"]["registration_status"]
          submission_group_id: string | null
          submission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          confirmed_at?: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          data_consent?: boolean
          event_id: string
          grade_level?: string | null
          id?: string
          notes?: string | null
          participant_full_name: string
          participant_type?: string
          school_id?: string | null
          school_name?: string | null
          status?: Database["public"]["Enums"]["registration_status"]
          submission_group_id?: string | null
          submission_id: string
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          confirmed_at?: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          data_consent?: boolean
          event_id?: string
          grade_level?: string | null
          id?: string
          notes?: string | null
          participant_full_name?: string
          participant_type?: string
          school_id?: string | null
          school_name?: string | null
          status?: Database["public"]["Enums"]["registration_status"]
          submission_group_id?: string | null
          submission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          permission: Database["public"]["Enums"]["app_permission"]
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          permission: Database["public"]["Enums"]["app_permission"]
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          permission?: Database["public"]["Enums"]["app_permission"]
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      school_talk_requests: {
        Row: {
          admin_notes: string | null
          assigned_to: string | null
          audience_grades: string | null
          city: string | null
          contact_email: string | null
          contact_name: string
          contact_phone: string | null
          contact_role: string | null
          created_at: string
          estimated_attendees: number | null
          event_id: string | null
          id: string
          institution_name: string
          message: string | null
          preferred_dates: string | null
          school_id: string | null
          status: Database["public"]["Enums"]["request_status"]
          submission_id: string
          topics: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          assigned_to?: string | null
          audience_grades?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name: string
          contact_phone?: string | null
          contact_role?: string | null
          created_at?: string
          estimated_attendees?: number | null
          event_id?: string | null
          id?: string
          institution_name: string
          message?: string | null
          preferred_dates?: string | null
          school_id?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          submission_id: string
          topics?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          assigned_to?: string | null
          audience_grades?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string
          contact_phone?: string | null
          contact_role?: string | null
          created_at?: string
          estimated_attendees?: number | null
          event_id?: string | null
          id?: string
          institution_name?: string
          message?: string | null
          preferred_dates?: string | null
          school_id?: string | null
          status?: Database["public"]["Enums"]["request_status"]
          submission_id?: string
          topics?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_talk_requests_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_talk_requests_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_talk_requests_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      schools: {
        Row: {
          address: string | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          contact_role: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_role?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_role?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      scientist_day_participants: {
        Row: {
          authorization_description: string | null
          authorization_status: Database["public"]["Enums"]["authorization_status"]
          authorization_type:
            | Database["public"]["Enums"]["authorization_type"]
            | null
          authorized_at: string | null
          authorized_by_name: string | null
          authorized_by_relationship: string | null
          created_at: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          guardian_email: string | null
          guardian_full_name: string
          guardian_phone: string | null
          guardian_relationship: string | null
          id: string
          proof_file_path: string | null
          proof_review_notes: string | null
          proof_review_status: Database["public"]["Enums"]["proof_review_status"]
          proof_reviewed_at: string | null
          proof_reviewed_by: string | null
          registration_id: string
          selected_areas: string[]
          special_needs_notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authorization_description?: string | null
          authorization_status?: Database["public"]["Enums"]["authorization_status"]
          authorization_type?:
            | Database["public"]["Enums"]["authorization_type"]
            | null
          authorized_at?: string | null
          authorized_by_name?: string | null
          authorized_by_relationship?: string | null
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          guardian_email?: string | null
          guardian_full_name: string
          guardian_phone?: string | null
          guardian_relationship?: string | null
          id?: string
          proof_file_path?: string | null
          proof_review_notes?: string | null
          proof_review_status?: Database["public"]["Enums"]["proof_review_status"]
          proof_reviewed_at?: string | null
          proof_reviewed_by?: string | null
          registration_id: string
          selected_areas?: string[]
          special_needs_notes?: string | null
          updated_at?: string
        }
        Update: {
          authorization_description?: string | null
          authorization_status?: Database["public"]["Enums"]["authorization_status"]
          authorization_type?:
            | Database["public"]["Enums"]["authorization_type"]
            | null
          authorized_at?: string | null
          authorized_by_name?: string | null
          authorized_by_relationship?: string | null
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          guardian_email?: string | null
          guardian_full_name?: string
          guardian_phone?: string | null
          guardian_relationship?: string | null
          id?: string
          proof_file_path?: string | null
          proof_review_notes?: string | null
          proof_review_status?: Database["public"]["Enums"]["proof_review_status"]
          proof_reviewed_at?: string | null
          proof_reviewed_by?: string | null
          registration_id?: string
          selected_areas?: string[]
          special_needs_notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scientist_day_participants_proof_reviewed_by_fkey"
            columns: ["proof_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scientist_day_participants_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: true
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_permission: {
        Args: {
          _permission: Database["public"]["Enums"]["app_permission"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_permission:
        | "manage_users"
        | "manage_schools"
        | "manage_events"
        | "manage_articles"
        | "view_registrations"
        | "manage_registrations"
        | "view_participant_data"
        | "manage_participant_data"
        | "manage_requests"
        | "view_logs"
        | "write_logs"
      app_role: "admin" | "coordinator" | "editor"
      article_status: "draft" | "published" | "archived"
      authorization_status: "pending" | "recorded" | "revoked"
      authorization_type:
        | "digital"
        | "email"
        | "signed_document"
        | "institutional"
        | "other"
      event_status: "draft" | "published" | "cancelled" | "completed"
      event_type:
        | "cientifico_por_un_dia"
        | "feria_stem"
        | "talk_cine"
        | "talk_colegio"
        | "taller"
        | "otro"
      proof_review_status:
        | "not_submitted"
        | "pending_review"
        | "approved"
        | "rejected"
      registration_status: "confirmed" | "cancelled" | "attended" | "no_show"
      request_status:
        | "new"
        | "in_review"
        | "approved"
        | "scheduled"
        | "completed"
        | "declined"
        | "cancelled"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_permission: [
        "manage_users",
        "manage_schools",
        "manage_events",
        "manage_articles",
        "view_registrations",
        "manage_registrations",
        "view_participant_data",
        "manage_participant_data",
        "manage_requests",
        "view_logs",
        "write_logs",
      ],
      app_role: ["admin", "coordinator", "editor"],
      article_status: ["draft", "published", "archived"],
      authorization_status: ["pending", "recorded", "revoked"],
      authorization_type: [
        "digital",
        "email",
        "signed_document",
        "institutional",
        "other",
      ],
      event_status: ["draft", "published", "cancelled", "completed"],
      event_type: [
        "cientifico_por_un_dia",
        "feria_stem",
        "talk_cine",
        "talk_colegio",
        "taller",
        "otro",
      ],
      proof_review_status: [
        "not_submitted",
        "pending_review",
        "approved",
        "rejected",
      ],
      registration_status: ["confirmed", "cancelled", "attended", "no_show"],
      request_status: [
        "new",
        "in_review",
        "approved",
        "scheduled",
        "completed",
        "declined",
        "cancelled",
      ],
    },
  },
} as const
