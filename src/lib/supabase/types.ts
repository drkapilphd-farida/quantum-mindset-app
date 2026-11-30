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
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      active_sessions: {
        Row: {
          created_at: string
          device_label: string | null
          last_active_at: string
          session_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          device_label?: string | null
          last_active_at?: string
          session_id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_label?: string | null
          last_active_at?: string
          session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_cost_log: {
        Row: {
          chunk_id: string | null
          created_at: string
          document_id: string | null
          error_message: string | null
          estimated_cost_cents: number
          feature: string
          id: string
          input_tokens: number
          model_id: string
          output_tokens: number
          processing_time_ms: number
          request_id: string
          success: boolean
        }
        Insert: {
          chunk_id?: string | null
          created_at?: string
          document_id?: string | null
          error_message?: string | null
          estimated_cost_cents: number
          feature: string
          id?: string
          input_tokens: number
          model_id: string
          output_tokens: number
          processing_time_ms: number
          request_id: string
          success: boolean
        }
        Update: {
          chunk_id?: string | null
          created_at?: string
          document_id?: string | null
          error_message?: string | null
          estimated_cost_cents?: number
          feature?: string
          id?: string
          input_tokens?: number
          model_id?: string
          output_tokens?: number
          processing_time_ms?: number
          request_id?: string
          success?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "ai_cost_log_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_events: {
        Row: {
          cost_cents: number | null
          created_at: string
          event_type: string
          id: string
          input_tokens: number | null
          learning_session_id: string | null
          metadata: Json
          model: string
          output_tokens: number | null
          provider: string
          user_id: string
        }
        Insert: {
          cost_cents?: number | null
          created_at?: string
          event_type: string
          id?: string
          input_tokens?: number | null
          learning_session_id?: string | null
          metadata?: Json
          model: string
          output_tokens?: number | null
          provider: string
          user_id: string
        }
        Update: {
          cost_cents?: number | null
          created_at?: string
          event_type?: string
          id?: string
          input_tokens?: number | null
          learning_session_id?: string | null
          metadata?: Json
          model?: string
          output_tokens?: number | null
          provider?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_events_learning_session_id_fkey"
            columns: ["learning_session_id"]
            isOneToOne: false
            referencedRelation: "learning_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: Json
        }
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: Json
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: Json
        }
        Relationships: []
      }
      certificates: {
        Row: {
          course_id: string
          id: string
          issued_at: string
          token: string
          user_id: string
        }
        Insert: {
          course_id: string
          id?: string
          issued_at?: string
          token?: string
          user_id: string
        }
        Update: {
          course_id?: string
          id?: string
          issued_at?: string
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      chapter_intelligence_blueprints: {
        Row: {
          chapter_order: number
          content_hash: string
          created_at: string
          data: Json
          document_id: string
          id: string
          updated_at: string
        }
        Insert: {
          chapter_order: number
          content_hash: string
          created_at?: string
          data: Json
          document_id: string
          id?: string
          updated_at?: string
        }
        Update: {
          chapter_order?: number
          content_hash?: string
          created_at?: string
          data?: Json
          document_id?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chapter_intelligence_blueprints_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      chapter_maps: {
        Row: {
          book_title: string | null
          created_at: string
          edited: boolean
          id: string
          ideas: Json
          lang: string
          palace_id: string | null
          questions: Json
          source: string
          text_hash: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          book_title?: string | null
          created_at?: string
          edited?: boolean
          id?: string
          ideas: Json
          lang: string
          palace_id?: string | null
          questions?: Json
          source: string
          text_hash: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          book_title?: string | null
          created_at?: string
          edited?: boolean
          id?: string
          ideas?: Json
          lang?: string
          palace_id?: string | null
          questions?: Json
          source?: string
          text_hash?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      class_enrollments: {
        Row: {
          class_id: string
          created_at: string
          id: string
          school_member_id: string
        }
        Insert: {
          class_id: string
          created_at?: string
          id?: string
          school_member_id: string
        }
        Update: {
          class_id?: string
          created_at?: string
          id?: string
          school_member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_enrollments_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_enrollments_school_member_id_fkey"
            columns: ["school_member_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
        ]
      }
      class_teachers: {
        Row: {
          class_id: string
          created_at: string
          id: string
          school_member_id: string
        }
        Insert: {
          class_id: string
          created_at?: string
          id?: string
          school_member_id: string
        }
        Update: {
          class_id?: string
          created_at?: string
          id?: string
          school_member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_teachers_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_teachers_school_member_id_fkey"
            columns: ["school_member_id"]
            isOneToOne: false
            referencedRelation: "school_members"
            referencedColumns: ["id"]
          },
        ]
      }
      classes: {
        Row: {
          created_at: string
          grade_level: string | null
          id: string
          name: string
          school_id: string
          section: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          grade_level?: string | null
          id?: string
          name: string
          school_id: string
          section?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          grade_level?: string | null
          id?: string
          name?: string
          school_id?: string
          section?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "classes_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          price_cents: number
          slug: string
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          price_cents?: number
          slug: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          price_cents?: number
          slug?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      curriculum_day_completions: {
        Row: {
          content_lang: string
          comprehension_accuracy_percent: number | null
          completed_at: string
          day: number
          id: string
          raw_wpm: number | null
          true_wpm: number | null
          user_id: string
        }
        Insert: {
          content_lang?: string
          comprehension_accuracy_percent?: number | null
          completed_at?: string
          day: number
          id?: string
          raw_wpm?: number | null
          true_wpm?: number | null
          user_id: string
        }
        Update: {
          content_lang?: string
          comprehension_accuracy_percent?: number | null
          completed_at?: string
          day?: number
          id?: string
          raw_wpm?: number | null
          true_wpm?: number | null
          user_id?: string
        }
        Relationships: []
      }
      curriculum_day_practice_attempts: {
        Row: {
          comprehension_accuracy_percent: number | null
          content_lang: string
          day: number
          id: string
          practised_at: string
          raw_wpm: number | null
          true_wpm: number | null
          user_id: string
        }
        Insert: {
          comprehension_accuracy_percent?: number | null
          content_lang?: string
          day: number
          id?: string
          practised_at?: string
          raw_wpm?: number | null
          true_wpm?: number | null
          user_id: string
        }
        Update: {
          comprehension_accuracy_percent?: number | null
          content_lang?: string
          day?: number
          id?: string
          practised_at?: string
          raw_wpm?: number | null
          true_wpm?: number | null
          user_id?: string
        }
        Relationships: []
      }
      daily_quantum_sessions: {
        Row: {
          content_lang: string
          accuracy_percent: number
          id: string
          occurred_at: string
          reading_score: number
          reading_wpm: number
          user_id: string
          xp_earned: number
        }
        Insert: {
          content_lang?: string
          accuracy_percent: number
          id?: string
          occurred_at?: string
          reading_score: number
          reading_wpm: number
          user_id: string
          xp_earned: number
        }
        Update: {
          content_lang?: string
          accuracy_percent?: number
          id?: string
          occurred_at?: string
          reading_score?: number
          reading_wpm?: number
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      digital_detox_checkins: {
        Row: {
          id: string
          kept_phone_away: boolean
          occurred_at: string
          user_id: string
        }
        Insert: {
          id?: string
          kept_phone_away: boolean
          occurred_at?: string
          user_id: string
        }
        Update: {
          id?: string
          kept_phone_away?: boolean
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      document_chunk_cache: {
        Row: {
          chunk_order: number
          content_hash: string
          created_at: string
          data: Json
          document_id: string
          id: string
          updated_at: string
        }
        Insert: {
          chunk_order: number
          content_hash: string
          created_at?: string
          data: Json
          document_id: string
          id?: string
          updated_at?: string
        }
        Update: {
          chunk_order?: number
          content_hash?: string
          created_at?: string
          data?: Json
          document_id?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_chunk_cache_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_processing_progress: {
        Row: {
          blueprints_generated: number
          chunks_enriched: number
          created_at: string
          document_id: string
          error_message: string | null
          id: string
          knowledge_graph_done: boolean
          learning_analysis_done: boolean
          learning_assets_generated: number
          locked_at: string | null
          stage: string
          total_chapters: number
          total_chunks: number
          updated_at: string
        }
        Insert: {
          blueprints_generated?: number
          chunks_enriched?: number
          created_at?: string
          document_id: string
          error_message?: string | null
          id?: string
          knowledge_graph_done?: boolean
          learning_analysis_done?: boolean
          learning_assets_generated?: number
          locked_at?: string | null
          stage?: string
          total_chapters?: number
          total_chunks?: number
          updated_at?: string
        }
        Update: {
          blueprints_generated?: number
          chunks_enriched?: number
          created_at?: string
          document_id?: string
          error_message?: string | null
          id?: string
          knowledge_graph_done?: boolean
          learning_analysis_done?: boolean
          learning_assets_generated?: number
          locked_at?: string | null
          stage?: string
          total_chapters?: number
          total_chunks?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_processing_progress_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      document_processing_summary: {
        Row: {
          claude_calls: number
          created_at: string
          document_id: string
          estimated_cost_cents: number
          id: string
          input_tokens: number
          output_tokens: number
          processed_chunks: number
          processing_time_ms: number
          reused_chunks: number
          skipped_calls: number
          total_chunks: number
          updated_at: string
        }
        Insert: {
          claude_calls: number
          created_at?: string
          document_id: string
          estimated_cost_cents: number
          id?: string
          input_tokens: number
          output_tokens: number
          processed_chunks: number
          processing_time_ms: number
          reused_chunks: number
          skipped_calls: number
          total_chunks: number
          updated_at?: string
        }
        Update: {
          claude_calls?: number
          created_at?: string
          document_id?: string
          estimated_cost_cents?: number
          id?: string
          input_tokens?: number
          output_tokens?: number
          processed_chunks?: number
          processing_time_ms?: number
          reused_chunks?: number
          skipped_calls?: number
          total_chunks?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_processing_summary_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          created_at: string
          id: string
          learning_project_id: string | null
          mime_type: string | null
          size_bytes: number | null
          status: string
          storage_path: string | null
          storage_paths: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          learning_project_id?: string | null
          mime_type?: string | null
          size_bytes?: number | null
          status?: string
          storage_path?: string | null
          storage_paths?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          learning_project_id?: string | null
          mime_type?: string | null
          size_bytes?: number | null
          status?: string
          storage_path?: string | null
          storage_paths?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_learning_project_id_fkey"
            columns: ["learning_project_id"]
            isOneToOne: false
            referencedRelation: "learning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      domain_performance_sessions: {
        Row: {
          accuracy_percent: number
          domain: string
          exercise_id: string
          id: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          accuracy_percent: number
          domain: string
          exercise_id: string
          id?: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          accuracy_percent?: number
          domain?: string
          exercise_id?: string
          id?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          course_id: string
          enrolled_at: string
          id: string
          user_id: string
        }
        Insert: {
          course_id: string
          enrolled_at?: string
          id?: string
          user_id: string
        }
        Update: {
          course_id?: string
          enrolled_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      entitlements: {
        Row: {
          created_at: string
          id: string
          key: string
          plan_id: string | null
          updated_at: string
          user_id: string | null
          value: Json
        }
        Insert: {
          created_at?: string
          id?: string
          key: string
          plan_id?: string | null
          updated_at?: string
          user_id?: string | null
          value: Json
        }
        Update: {
          created_at?: string
          id?: string
          key?: string
          plan_id?: string | null
          updated_at?: string
          user_id?: string | null
          value?: Json
        }
        Relationships: [
          {
            foreignKeyName: "entitlements_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      exercise_progress: {
        Row: {
          completed_at: string | null
          exercise_id: string
          id: string
          lab_id: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          exercise_id: string
          id?: string
          lab_id: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          exercise_id?: string
          id?: string
          lab_id?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      exercise_results: {
        Row: {
          accuracy_percent: number | null
          content_lang: string | null
          curriculum_day: number | null
          details: Json
          duration_ms: number | null
          exercise_id: string
          id: string
          is_replay: boolean
          level_end: number | null
          level_start: number | null
          played_at: string
          rounds: number | null
          score: number
          user_id: string
        }
        Insert: {
          accuracy_percent?: number | null
          content_lang?: string | null
          curriculum_day?: number | null
          details?: Json
          duration_ms?: number | null
          exercise_id: string
          id?: string
          is_replay?: boolean
          level_end?: number | null
          level_start?: number | null
          played_at?: string
          rounds?: number | null
          score: number
          user_id: string
        }
        Update: {
          accuracy_percent?: number | null
          content_lang?: string | null
          curriculum_day?: number | null
          details?: Json
          duration_ms?: number | null
          exercise_id?: string
          id?: string
          is_replay?: boolean
          level_end?: number | null
          level_start?: number | null
          played_at?: string
          rounds?: number | null
          score?: number
          user_id?: string
        }
        Relationships: []
      }
      families: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      family_members: {
        Row: {
          created_at: string
          display_name: string | null
          family_id: string
          id: string
          member_type: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          family_id: string
          id?: string
          member_type?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          display_name?: string | null
          family_id?: string
          id?: string
          member_type?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "family_members_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      fixation_sessions: {
        Row: {
          accuracy_percent: number | null
          completed: boolean
          duration_seconds: number
          exercise_type: string
          id: string
          level: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          accuracy_percent?: number | null
          completed?: boolean
          duration_seconds: number
          exercise_type: string
          id?: string
          level: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          accuracy_percent?: number | null
          completed?: boolean
          duration_seconds?: number
          exercise_type?: string
          id?: string
          level?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      focus_discovery_sessions: {
        Row: {
          completed: boolean
          events: Json
          id: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          events: Json
          id?: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          events?: Json
          id?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      generated_learning_content: {
        Row: {
          created_at: string
          data: Json
          document_id: string
          id: string
          mode_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          data: Json
          document_id: string
          id?: string
          mode_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: Json
          document_id?: string
          id?: string
          mode_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "generated_learning_content_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      image_persistence_sessions: {
        Row: {
          completed: boolean
          duration_seconds: number
          id: string
          image_used: string
          notes: string | null
          observation_response: string | null
          occurred_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          duration_seconds: number
          id?: string
          image_used: string
          notes?: string | null
          observation_response?: string | null
          occurred_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          duration_seconds?: number
          id?: string
          image_used?: string
          notes?: string | null
          observation_response?: string | null
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      journey_baseline_diagnostics: {
        Row: {
          content_lang: string
          accuracy_percent: number
          id: string
          occurred_at: string
          raw_wpm: number
          true_baseline_wpm: number
          user_id: string
        }
        Insert: {
          content_lang?: string
          accuracy_percent: number
          id?: string
          occurred_at?: string
          raw_wpm: number
          true_baseline_wpm: number
          user_id: string
        }
        Update: {
          content_lang?: string
          accuracy_percent?: number
          id?: string
          occurred_at?: string
          raw_wpm?: number
          true_baseline_wpm?: number
          user_id?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          focus_percent: number
          full_name: string
          id: string
          memory_percent: number
          reading_wpm: number
          whatsapp_number: string
        }
        Insert: {
          created_at?: string
          focus_percent: number
          full_name: string
          id?: string
          memory_percent: number
          reading_wpm: number
          whatsapp_number: string
        }
        Update: {
          created_at?: string
          focus_percent?: number
          full_name?: string
          id?: string
          memory_percent?: number
          reading_wpm?: number
          whatsapp_number?: string
        }
        Relationships: []
      }
      // Hand-added to match supabase/migrations/20260916000001_create_
      // overthinking_test_leads.sql, which has NOT been applied to the
      // live database from this environment (no Supabase CLI/psql
      // access here — see that migration's own doc comment and the
      // "Build the Overthinking Test Free Assessment" task's final
      // report). This entry keeps `submitOverthinkingTestLead.ts`
      // type-checking against the shape the migration will produce once
      // it's actually run; regenerate this file for real (`supabase gen
      // types typescript`) after applying the migration, rather than
      // trusting this hand-written copy indefinitely.
      memory_creations: {
        Row: {
          created_at: string
          id: string
          items: Json
          lang: string
          method: string
          story: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          items: Json
          lang: string
          method: string
          story?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          items?: Json
          lang?: string
          method?: string
          story?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      memory_palaces: {
        Row: {
          created_at: string
          id: string
          kind: string
          name: string
          stations: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind: string
          name: string
          stations: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          name?: string
          stations?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      overthinking_test_leads: {
        Row: {
          created_at: string
          full_name: string
          id: string
          overall_score: number
          overthinking_score: number
          stress_score: number
          whatsapp_number: string
          worry_score: number
        }
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          overall_score: number
          overthinking_score: number
          stress_score: number
          whatsapp_number: string
          worry_score: number
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          overall_score?: number
          overthinking_score?: number
          stress_score?: number
          whatsapp_number?: string
          worry_score?: number
        }
        Relationships: []
      }
      learning_asset_bundles: {
        Row: {
          chapter_order: number
          content_hash: string
          created_at: string
          data: Json
          document_id: string
          id: string
          updated_at: string
        }
        Insert: {
          chapter_order: number
          content_hash: string
          created_at?: string
          data: Json
          document_id: string
          id?: string
          updated_at?: string
        }
        Update: {
          chapter_order?: number
          content_hash?: string
          created_at?: string
          data?: Json
          document_id?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_asset_bundles_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_documents: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          id: string
          processed_content: Json | null
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          id?: string
          processed_content?: Json | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          id?: string
          processed_content?: Json | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      learning_projects: {
        Row: {
          created_at: string
          description: string | null
          family_id: string | null
          id: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          family_id?: string | null
          id?: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          family_id?: string | null
          id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_projects_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          data: Json
          id: string
          learning_project_id: string | null
          session_type: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          data?: Json
          id?: string
          learning_project_id?: string | null
          session_type: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          data?: Json
          id?: string
          learning_project_id?: string | null
          session_type?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_sessions_learning_project_id_fkey"
            columns: ["learning_project_id"]
            isOneToOne: false
            referencedRelation: "learning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_completions: {
        Row: {
          completed_at: string
          id: string
          lesson_id: string
          user_id: string
        }
        Insert: {
          completed_at?: string
          id?: string
          lesson_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          lesson_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_completions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          content: string | null
          content_url: string | null
          course_id: string
          created_at: string
          duration_seconds: number
          id: string
          is_published: boolean
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        Insert: {
          content?: string | null
          content_url?: string | null
          course_id: string
          created_at?: string
          duration_seconds?: number
          id?: string
          is_published?: boolean
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          content_url?: string | null
          course_id?: string
          created_at?: string
          duration_seconds?: number
          id?: string
          is_published?: boolean
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      live_masterclass_waitlist: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      franchise_leads: {
        Row: {
          background: string | null
          city: string
          id: string
          name: string
          phone: string
          status: string
          submitted_at: string
          updated_at: string
          why_interested: string | null
        }
        Insert: {
          background?: string | null
          city: string
          id?: string
          name: string
          phone: string
          status?: string
          submitted_at?: string
          updated_at?: string
          why_interested?: string | null
        }
        Update: {
          background?: string | null
          city?: string
          id?: string
          name?: string
          phone?: string
          status?: string
          submitted_at?: string
          updated_at?: string
          why_interested?: string | null
        }
        Relationships: []
      }
      habit_builder_payments: {
        Row: {
          amount_cents: number | null
          created_at: string
          currency: string | null
          email: string | null
          granted_at: string | null
          id: string
          phone: string | null
          razorpay_payment_id: string
          user_id: string | null
        }
        Insert: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          email?: string | null
          granted_at?: string | null
          id?: string
          phone?: string | null
          razorpay_payment_id: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          email?: string | null
          granted_at?: string | null
          id?: string
          phone?: string | null
          razorpay_payment_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      masterclasses: {
        Row: {
          created_at: string
          description: string
          id: string
          is_active: boolean
          join_url: string | null
          mentor_name: string
          recording_url: string | null
          scheduled_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          is_active?: boolean
          join_url?: string | null
          mentor_name?: string
          recording_url?: string | null
          scheduled_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          join_url?: string | null
          mentor_name?: string
          recording_url?: string | null
          scheduled_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          device_label: string | null
          endpoint: string
          failed_count: number
          id: string
          last_success_at: string | null
          p256dh: string
          user_id: string
        }
        Insert: {
          auth: string
          created_at?: string
          device_label?: string | null
          endpoint: string
          failed_count?: number
          id?: string
          last_success_at?: string | null
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          device_label?: string | null
          endpoint?: string
          failed_count?: number
          id?: string
          last_success_at?: string | null
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      reminder_log: {
        Row: {
          channel: string
          created_at: string
          detail: string | null
          id: string
          ist_date: string
          kind: string
          status: string
          user_id: string
        }
        Insert: {
          channel: string
          created_at?: string
          detail?: string | null
          id?: string
          ist_date: string
          kind: string
          status: string
          user_id: string
        }
        Update: {
          channel?: string
          created_at?: string
          detail?: string | null
          id?: string
          ist_date?: string
          kind?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      reminder_settings: {
        Row: {
          admin_disabled: boolean
          admin_note: string | null
          push_enabled: boolean
          reminder_time: string
          updated_at: string
          user_id: string
          whatsapp_number: string | null
          whatsapp_opt_in: boolean
          whatsapp_opted_in_at: string | null
        }
        Insert: {
          admin_disabled?: boolean
          admin_note?: string | null
          push_enabled?: boolean
          reminder_time?: string
          updated_at?: string
          user_id: string
          whatsapp_number?: string | null
          whatsapp_opt_in?: boolean
          whatsapp_opted_in_at?: string | null
        }
        Update: {
          admin_disabled?: boolean
          admin_note?: string | null
          push_enabled?: boolean
          reminder_time?: string
          updated_at?: string
          user_id?: string
          whatsapp_number?: string | null
          whatsapp_opt_in?: boolean
          whatsapp_opted_in_at?: string | null
        }
        Relationships: []
      }
      curriculum_day_activity: {
        Row: {
          active_seconds: number
          completed_active_seconds: number | null
          day: number
          last_beat_at: string | null
          paced: boolean
          short_attempts: number
          started_at: string
          steps_done: string[]
          updated_at: string
          user_id: string
        }
        Insert: {
          active_seconds?: number
          completed_active_seconds?: number | null
          day: number
          last_beat_at?: string | null
          paced?: boolean
          short_attempts?: number
          started_at?: string
          steps_done?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          active_seconds?: number
          completed_active_seconds?: number | null
          day?: number
          last_beat_at?: string | null
          paced?: boolean
          short_attempts?: number
          started_at?: string
          steps_done?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      curriculum_pace_settings: {
        Row: {
          note: string | null
          pace_off: boolean
          set_at: string
          set_by: string
          user_id: string
        }
        Insert: {
          note?: string | null
          pace_off?: boolean
          set_at?: string
          set_by: string
          user_id: string
        }
        Update: {
          note?: string | null
          pace_off?: boolean
          set_at?: string
          set_by?: string
          user_id?: string
        }
        Relationships: []
      }
      live_class_attendance: {
        Row: {
          class_number: number
          counts: boolean
          id: string
          kind: string
          marked_at: string
          marked_by: string
          session_id: string | null
          user_id: string
        }
        Insert: {
          class_number: number
          counts: boolean
          id?: string
          kind: string
          marked_at?: string
          marked_by: string
          session_id?: string | null
          user_id: string
        }
        Update: {
          class_number?: number
          counts?: boolean
          id?: string
          kind?: string
          marked_at?: string
          marked_by?: string
          session_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      live_class_registrations: {
        Row: {
          cancelled_at: string | null
          created_at: string
          id: string
          session_id: string
          user_id: string
        }
        Insert: {
          cancelled_at?: string | null
          created_at?: string
          id?: string
          session_id: string
          user_id: string
        }
        Update: {
          cancelled_at?: string | null
          created_at?: string
          id?: string
          session_id?: string
          user_id?: string
        }
        Relationships: []
      }
      live_class_sessions: {
        Row: {
          class_number: number
          created_at: string
          ends_at: string
          id: string
          starts_at: string
          status: string
          topic_override: string | null
        }
        Insert: {
          class_number: number
          created_at?: string
          ends_at: string
          id?: string
          starts_at: string
          status?: string
          topic_override?: string | null
        }
        Update: {
          class_number?: number
          created_at?: string
          ends_at?: string
          id?: string
          starts_at?: string
          status?: string
          topic_override?: string | null
        }
        Relationships: []
      }
      masterclass_payments: {
        Row: {
          amount_cents: number | null
          batch_start: string | null
          customer_name: string | null
          offer: string | null
          payment_link_id: string | null
          sharp_brain_offer_id: string | null
          created_at: string
          currency: string | null
          email: string | null
          granted_at: string | null
          id: string
          phone: string | null
          razorpay_payment_id: string
          user_id: string | null
          note: string | null
          paid_on: string | null
          payment_mode: string | null
          recorded_by: string | null
          refunded_at: string | null
          source: string
          plan_type: string
        }
        Insert: {
          amount_cents?: number | null
          batch_start?: string | null
          customer_name?: string | null
          offer?: string | null
          payment_link_id?: string | null
          sharp_brain_offer_id?: string | null
          created_at?: string
          currency?: string | null
          email?: string | null
          granted_at?: string | null
          id?: string
          phone?: string | null
          razorpay_payment_id: string
          user_id?: string | null
          note?: string | null
          paid_on?: string | null
          payment_mode?: string | null
          recorded_by?: string | null
          refunded_at?: string | null
          source?: string
          plan_type?: string
        }
        Update: {
          amount_cents?: number | null
          batch_start?: string | null
          customer_name?: string | null
          offer?: string | null
          payment_link_id?: string | null
          sharp_brain_offer_id?: string | null
          created_at?: string
          currency?: string | null
          email?: string | null
          granted_at?: string | null
          id?: string
          phone?: string | null
          razorpay_payment_id?: string
          user_id?: string | null
          note?: string | null
          paid_on?: string | null
          payment_mode?: string | null
          recorded_by?: string | null
          refunded_at?: string | null
          source?: string
          plan_type?: string
        }
        Relationships: []
      }
      class_recordings: {
        Row: {
          id: string
          class_number: number
          title: string
          class_date: string
          youtube_id: string
          sort_order: number
          hidden: boolean
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          class_number: number
          title: string
          class_date: string
          youtube_id: string
          sort_order?: number
          hidden?: boolean
          created_by: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          class_number?: number
          title?: string
          class_date?: string
          youtube_id?: string
          sort_order?: number
          hidden?: boolean
          created_by?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      unmatched_payments: {
        Row: {
          id: string
          razorpay_payment_id: string
          event: string
          reason: string
          payment_link_id: string | null
          short_url: string | null
          amount_cents: number | null
          currency: string | null
          email: string | null
          phone: string | null
          customer_name: string | null
          notes: Json
          reviewed_at: string | null
          reviewed_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          razorpay_payment_id: string
          event: string
          reason: string
          payment_link_id?: string | null
          short_url?: string | null
          amount_cents?: number | null
          currency?: string | null
          email?: string | null
          phone?: string | null
          customer_name?: string | null
          notes?: Json
          reviewed_at?: string | null
          reviewed_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          razorpay_payment_id?: string
          event?: string
          reason?: string
          payment_link_id?: string | null
          short_url?: string | null
          amount_cents?: number | null
          currency?: string | null
          email?: string | null
          phone?: string | null
          customer_name?: string | null
          notes?: Json
          reviewed_at?: string | null
          reviewed_by?: string | null
          created_at?: string
        }
        Relationships: []
      }
      memory_discovery_sessions: {
        Row: {
          completed: boolean
          events: Json
          id: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          events: Json
          id?: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          events?: Json
          id?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mentor_conversation_turns: {
        Row: {
          content: string
          created_at: string
          id: string
          mentor_session_id: string
          role: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          mentor_session_id: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          mentor_session_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_conversation_turns_mentor_session_id_fkey"
            columns: ["mentor_session_id"]
            isOneToOne: false
            referencedRelation: "mentor_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_sessions: {
        Row: {
          created_at: string
          ended_at: string | null
          id: string
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mind_passport_snapshots: {
        Row: {
          achievement_count: number
          growth_percent: number | null
          latest_ai_summary: string
          observation_style: string
          primary_trait: string
          updated_at: string
          user_id: string
          visual_dna_level: string
          visual_intelligence_score: number
        }
        Insert: {
          achievement_count: number
          growth_percent?: number | null
          latest_ai_summary: string
          observation_style: string
          primary_trait: string
          updated_at?: string
          user_id: string
          visual_dna_level: string
          visual_intelligence_score: number
        }
        Update: {
          achievement_count?: number
          growth_percent?: number | null
          latest_ai_summary?: string
          observation_style?: string
          primary_trait?: string
          updated_at?: string
          user_id?: string
          visual_dna_level?: string
          visual_intelligence_score?: number
        }
        Relationships: []
      }
      parent_feedback: {
        Row: {
          created_at: string
          feedback_text: string | null
          id: string
          nps_score: number
          school_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          feedback_text?: string | null
          id?: string
          nps_score: number
          school_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          feedback_text?: string | null
          id?: string
          nps_score?: number
          school_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_feedback_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_resources: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          display_order: number
          file_type: string | null
          file_url: string
          id: string
          is_published: boolean
          scheduled_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number
          file_type?: string | null
          file_url: string
          id?: string
          is_published?: boolean
          scheduled_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          display_order?: number
          file_type?: string | null
          file_url?: string
          id?: string
          is_published?: boolean
          scheduled_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      permissions: {
        Row: {
          created_at: string
          description: string | null
          id: string
          key: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          key: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          key?: string
        }
        Relationships: []
      }
      persistence_challenge_sessions: {
        Row: {
          completed: boolean
          duration_seconds: number
          id: string
          image_id: string
          journal_notes: string | null
          occurred_at: string
          reflection_response: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          duration_seconds: number
          id?: string
          image_id: string
          journal_notes?: string | null
          occurred_at?: string
          reflection_response: string
          user_id: string
        }
        Update: {
          completed?: boolean
          duration_seconds?: number
          id?: string
          image_id?: string
          journal_notes?: string | null
          occurred_at?: string
          reflection_response?: string
          user_id?: string
        }
        Relationships: []
      }
      plans: {
        Row: {
          billing_interval: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          key: string
          max_family_members: number | null
          name: string
          price_cents: number
          updated_at: string
        }
        Insert: {
          billing_interval: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          key: string
          max_family_members?: number | null
          name: string
          price_cents?: number
          updated_at?: string
        }
        Update: {
          billing_interval?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          key?: string
          max_family_members?: number | null
          name?: string
          price_cents?: number
          updated_at?: string
        }
        Relationships: []
      }
      practice_sessions: {
        Row: {
          completed: boolean
          duration_ms: number
          exercise_id: string
          id: string
          lab_id: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          completed: boolean
          duration_ms: number
          exercise_id: string
          id?: string
          lab_id: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          duration_ms?: number
          exercise_id?: string
          id?: string
          lab_id?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          preferred_language: string | null
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          selected_reading_goal: string | null
          updated_at: string
        }
        Insert: {
          preferred_language?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          selected_reading_goal?: string | null
          updated_at?: string
        }
        Update: {
          preferred_language?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          selected_reading_goal?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      program_certificates: {
        Row: {
          code: string
          completed_on: string
          id: string
          issued_at: string
          learner_name: string
          program: string
          revoked_at: string | null
          snapshot: Json
          user_id: string
        }
        Insert: {
          code: string
          completed_on: string
          id?: string
          issued_at?: string
          learner_name: string
          program?: string
          revoked_at?: string | null
          snapshot?: Json
          user_id: string
        }
        Update: {
          code?: string
          completed_on?: string
          id?: string
          issued_at?: string
          learner_name?: string
          program?: string
          revoked_at?: string | null
          snapshot?: Json
          user_id?: string
        }
        Relationships: []
      }
      progress_transfers: {
        Row: {
          created_at: string
          from_email: string
          from_user_id: string | null
          id: string
          summary: Json
          to_email: string
          to_user_id: string | null
          transferred_by: string
        }
        Insert: {
          created_at?: string
          from_email: string
          from_user_id?: string | null
          id?: string
          summary?: Json
          to_email: string
          to_user_id?: string | null
          transferred_by: string
        }
        Update: {
          created_at?: string
          from_email?: string
          from_user_id?: string | null
          id?: string
          summary?: Json
          to_email?: string
          to_user_id?: string | null
          transferred_by?: string
        }
        Relationships: []
      }
      qsr_reading_assessments: {
        Row: {
          content_lang: string
          completed_at: string
          document_id: string
          id: string
          overall_wpm: number
          reading_style: string
          recommendation_reason: string
          recommended_mode: string
          stage_results: Json
          user_id: string
        }
        Insert: {
          content_lang?: string
          completed_at?: string
          document_id: string
          id?: string
          overall_wpm: number
          reading_style: string
          recommendation_reason: string
          recommended_mode: string
          stage_results: Json
          user_id: string
        }
        Update: {
          content_lang?: string
          completed_at?: string
          document_id?: string
          id?: string
          overall_wpm?: number
          reading_style?: string
          recommendation_reason?: string
          recommended_mode?: string
          stage_results?: Json
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "qsr_reading_assessments_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      qsr_reading_speed_samples: {
        Row: {
          content_lang: string
          document_id: string
          id: string
          mode: string
          recorded_at: string
          user_id: string
          wpm: number | null
        }
        Insert: {
          content_lang?: string
          document_id: string
          id?: string
          mode: string
          recorded_at?: string
          user_id: string
          wpm?: number | null
        }
        Update: {
          content_lang?: string
          document_id?: string
          id?: string
          mode?: string
          recorded_at?: string
          user_id?: string
          wpm?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "qsr_reading_speed_samples_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      quantum_document_analysis_cache: {
        Row: {
          ai_summary: string
          content_hash: string
          created_at: string
          feynman_challenge: Json
          hit_count: number
          keyword_icons: Json | null
          keywords: string[]
          last_hit_at: string | null
          mnemonics: Json
          model_id: string
          one_sentence_summary: string | null
          quiz_questions: Json
          reading_text: string | null
          recall_questions: string[] | null
          short_story: string | null
          spider_notes: Json
          subject_lens: Json
          target_language: string
        }
        Insert: {
          ai_summary: string
          content_hash: string
          created_at?: string
          feynman_challenge: Json
          hit_count?: number
          keyword_icons?: Json | null
          keywords: string[]
          last_hit_at?: string | null
          mnemonics: Json
          model_id: string
          one_sentence_summary?: string | null
          quiz_questions: Json
          reading_text?: string | null
          recall_questions?: string[] | null
          short_story?: string | null
          spider_notes: Json
          subject_lens: Json
          target_language: string
        }
        Update: {
          ai_summary?: string
          content_hash?: string
          created_at?: string
          feynman_challenge?: Json
          hit_count?: number
          keyword_icons?: Json | null
          keywords?: string[]
          last_hit_at?: string | null
          mnemonics?: Json
          model_id?: string
          one_sentence_summary?: string | null
          quiz_questions?: Json
          reading_text?: string | null
          recall_questions?: string[] | null
          short_story?: string | null
          spider_notes?: Json
          subject_lens?: Json
          target_language?: string
        }
        Relationships: []
      }
      quantum_document_sessions: {
        Row: {
          correct_answers_count: number
          id: string
          occurred_at: string
          quantum_document_id: string
          score_percent: number | null
          total_questions_count: number
          user_id: string
          xp_earned: number
        }
        Insert: {
          correct_answers_count: number
          id?: string
          occurred_at?: string
          quantum_document_id: string
          score_percent?: number | null
          total_questions_count: number
          user_id: string
          xp_earned: number
        }
        Update: {
          correct_answers_count?: number
          id?: string
          occurred_at?: string
          quantum_document_id?: string
          score_percent?: number | null
          total_questions_count?: number
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "quantum_document_sessions_quantum_document_id_fkey"
            columns: ["quantum_document_id"]
            isOneToOne: false
            referencedRelation: "quantum_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      quantum_documents: {
        Row: {
          ai_summary: string | null
          created_at: string
          feynman_challenge: Json | null
          id: string
          is_metadata_only_summary: boolean
          keyword_icons: Json | null
          keywords: string[] | null
          mnemonics: Json | null
          one_sentence_summary: string | null
          quiz_questions: Json | null
          raw_text: string
          reading_text: string | null
          recall_questions: string[] | null
          short_story: string | null
          spider_notes: Json | null
          subject_lens: Json | null
          target_language: string
          title: string
          user_id: string
        }
        Insert: {
          ai_summary?: string | null
          created_at?: string
          feynman_challenge?: Json | null
          id?: string
          is_metadata_only_summary?: boolean
          keyword_icons?: Json | null
          keywords?: string[] | null
          mnemonics?: Json | null
          one_sentence_summary?: string | null
          quiz_questions?: Json | null
          raw_text: string
          reading_text?: string | null
          recall_questions?: string[] | null
          short_story?: string | null
          spider_notes?: Json | null
          subject_lens?: Json | null
          target_language?: string
          title: string
          user_id: string
        }
        Update: {
          ai_summary?: string | null
          created_at?: string
          feynman_challenge?: Json | null
          id?: string
          is_metadata_only_summary?: boolean
          keyword_icons?: Json | null
          keywords?: string[] | null
          mnemonics?: Json | null
          one_sentence_summary?: string | null
          quiz_questions?: Json | null
          raw_text?: string
          reading_text?: string | null
          recall_questions?: string[] | null
          short_story?: string | null
          spider_notes?: Json | null
          subject_lens?: Json | null
          target_language?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      reading_discovery_sessions: {
        Row: {
          completed: boolean
          events: Json
          id: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          events: Json
          id?: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          events?: Json
          id?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
      reading_intelligence_sessions: {
        Row: {
          content_lang: string
          accuracy_percent: number
          attention_level: string | null
          attention_score: number
          category: string
          completed: boolean
          completion_percent: number
          comprehension_percent: number
          difficulty: string
          focus_mode: boolean
          hints_used: number
          id: string
          mode: string | null
          occurred_at: string
          passage_id: string
          pause_count: number
          reading_intelligence_score: number
          reading_time_ms: number
          resume_count: number
          user_id: string
          wpm: number
        }
        Insert: {
          content_lang?: string
          accuracy_percent: number
          attention_level?: string | null
          attention_score?: number
          category: string
          completed?: boolean
          completion_percent?: number
          comprehension_percent: number
          difficulty: string
          focus_mode?: boolean
          hints_used?: number
          id?: string
          mode?: string | null
          occurred_at?: string
          passage_id: string
          pause_count?: number
          reading_intelligence_score: number
          reading_time_ms: number
          resume_count?: number
          user_id: string
          wpm: number
        }
        Update: {
          content_lang?: string
          accuracy_percent?: number
          attention_level?: string | null
          attention_score?: number
          category?: string
          completed?: boolean
          completion_percent?: number
          comprehension_percent?: number
          difficulty?: string
          focus_mode?: boolean
          hints_used?: number
          id?: string
          mode?: string | null
          occurred_at?: string
          passage_id?: string
          pause_count?: number
          reading_intelligence_score?: number
          reading_time_ms?: number
          resume_count?: number
          user_id?: string
          wpm?: number
        }
        Relationships: []
      }
      reading_positions: {
        Row: {
          finished: boolean
          mode: string
          section: number
          source: string
          source_ref: string
          updated_at: string
          user_id: string
          word_index: number
          wpm: number
        }
        Insert: {
          finished?: boolean
          mode?: string
          section?: number
          source: string
          source_ref: string
          updated_at?: string
          user_id: string
          word_index?: number
          wpm: number
        }
        Update: {
          finished?: boolean
          mode?: string
          section?: number
          source?: string
          source_ref?: string
          updated_at?: string
          user_id?: string
          word_index?: number
          wpm?: number
        }
        Relationships: []
      }
      reading_tests: {
        Row: {
          answers: Json
          comprehension_percent: number
          created_at: string
          curriculum_day: number | null
          effective_wpm: number
          elapsed_ms: number
          form_id: string
          id: string
          kind: string
          lang: string
          status: string
          user_id: string
          wpm: number
          word_count: number
        }
        Insert: {
          answers?: Json
          comprehension_percent: number
          created_at?: string
          curriculum_day?: number | null
          effective_wpm: number
          elapsed_ms: number
          form_id: string
          id?: string
          kind: string
          lang: string
          status: string
          user_id: string
          wpm: number
          word_count: number
        }
        Update: {
          answers?: Json
          comprehension_percent?: number
          created_at?: string
          curriculum_day?: number | null
          effective_wpm?: number
          elapsed_ms?: number
          form_id?: string
          id?: string
          kind?: string
          lang?: string
          status?: string
          user_id?: string
          wpm?: number
          word_count?: number
        }
        Relationships: []
      }
      review_items: {
        Row: {
          back: Json
          created_at: string
          due_at: string | null
          front: Json
          id: string
          lang: string
          last_result: string | null
          reviews: number
          source: string
          source_ref: string | null
          step: number
          updated_at: string
          user_id: string
        }
        Insert: {
          back: Json
          created_at?: string
          due_at?: string | null
          front: Json
          id?: string
          lang: string
          last_result?: string | null
          reviews?: number
          source: string
          source_ref?: string | null
          step?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          back?: Json
          created_at?: string
          due_at?: string | null
          front?: Json
          id?: string
          lang?: string
          last_result?: string | null
          reviews?: number
          source?: string
          source_ref?: string | null
          step?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      role_permissions: {
        Row: {
          permission_id: string
          role_id: string
        }
        Insert: {
          permission_id: string
          role_id: string
        }
        Update: {
          permission_id?: string
          role_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_permission_id_fkey"
            columns: ["permission_id"]
            isOneToOne: false
            referencedRelation: "permissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          key: string
          name: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          key: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          key?: string
          name?: string
        }
        Relationships: []
      }
      school_ai_usage_log: {
        Row: {
          id: string
          occurred_at: string
          quantum_document_id: string | null
          school_id: string
          user_id: string
        }
        Insert: {
          id?: string
          occurred_at?: string
          quantum_document_id?: string | null
          school_id: string
          user_id: string
        }
        Update: {
          id?: string
          occurred_at?: string
          quantum_document_id?: string | null
          school_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_ai_usage_log_quantum_document_id_fkey"
            columns: ["quantum_document_id"]
            isOneToOne: false
            referencedRelation: "quantum_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "school_ai_usage_log_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_billing_events: {
        Row: {
          amount_cents: number | null
          created_at: string
          currency: string | null
          event_type: string
          id: string
          occurred_at: string
          razorpay_payment_id: string | null
          razorpay_subscription_id: string
          school_id: string
        }
        Insert: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          event_type: string
          id?: string
          occurred_at?: string
          razorpay_payment_id?: string | null
          razorpay_subscription_id: string
          school_id: string
        }
        Update: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          event_type?: string
          id?: string
          occurred_at?: string
          razorpay_payment_id?: string | null
          razorpay_subscription_id?: string
          school_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "school_billing_events_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_leads: {
        Row: {
          city: string
          contact_name: string
          created_at: string
          email: string | null
          id: string
          lang: string
          message: string | null
          notes: string | null
          phone: string
          preferred_month: string | null
          role: string
          school_name: string
          status: string
          students: number | null
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        Insert: {
          city: string
          contact_name: string
          created_at?: string
          email?: string | null
          id?: string
          lang?: string
          message?: string | null
          notes?: string | null
          phone: string
          preferred_month?: string | null
          role: string
          school_name: string
          status?: string
          students?: number | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          city?: string
          contact_name?: string
          created_at?: string
          email?: string | null
          id?: string
          lang?: string
          message?: string | null
          notes?: string | null
          phone?: string
          preferred_month?: string | null
          role?: string
          school_name?: string
          status?: string
          students?: number | null
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: []
      }
      school_members: {
        Row: {
          created_at: string
          id: string
          role: string
          roll_number: string | null
          school_id: string
          status: string
          updated_at: string
          user_id: string
          username: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          role: string
          roll_number?: string | null
          school_id: string
          status?: string
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          roll_number?: string | null
          school_id?: string
          status?: string
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "school_members_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: false
            referencedRelation: "schools"
            referencedColumns: ["id"]
          },
        ]
      }
      school_page_settings: {
        Row: {
          id: number
          settings: Json
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: number
          settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: number
          settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      schools: {
        Row: {
          billing_cycle: string | null
          created_at: string
          expires_at: string | null
          id: string
          logo_url: string | null
          max_students: number
          monthly_ai_quota: number
          name: string
          owner_id: string
          payment_status: string
          razorpay_customer_id: string | null
          razorpay_subscription_id: string | null
          slug: string
          status: string
          tier: string
          type: string
          updated_at: string
        }
        Insert: {
          billing_cycle?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          logo_url?: string | null
          max_students?: number
          monthly_ai_quota?: number
          name: string
          owner_id: string
          payment_status?: string
          razorpay_customer_id?: string | null
          razorpay_subscription_id?: string | null
          slug: string
          status?: string
          tier?: string
          type?: string
          updated_at?: string
        }
        Update: {
          billing_cycle?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          logo_url?: string | null
          max_students?: number
          monthly_ai_quota?: number
          name?: string
          owner_id?: string
          payment_status?: string
          razorpay_customer_id?: string | null
          razorpay_subscription_id?: string | null
          slug?: string
          status?: string
          tier?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      smart_notes: {
        Row: {
          content: string
          created_at: string
          document_id: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content?: string
          created_at?: string
          document_id: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          document_id?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "smart_notes_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      sharp_brain_offers: {
        Row: {
          created_at: string
          discount_inr: number
          expires_at: string
          id: string
          kind: string
          razorpay_payment_id: string | null
          redeemed_at: string | null
          speed_test_result_id: string | null
          whatsapp_number: string
        }
        Insert: {
          created_at?: string
          discount_inr: number
          expires_at: string
          id?: string
          kind?: string
          razorpay_payment_id?: string | null
          redeemed_at?: string | null
          speed_test_result_id?: string | null
          whatsapp_number: string
        }
        Update: {
          created_at?: string
          discount_inr?: number
          expires_at?: string
          id?: string
          kind?: string
          razorpay_payment_id?: string | null
          redeemed_at?: string | null
          speed_test_result_id?: string | null
          whatsapp_number?: string
        }
        Relationships: []
      }
      brain_unlock_events: {
        Row: {
          id: number
          session_id: string
          event: string
          role: string | null
          lang: string | null
          duo: boolean
          data: Json
          utm_source: string | null
          utm_medium: string | null
          utm_campaign: string | null
          created_at: string
        }
        Insert: {
          id?: number
          session_id: string
          event: string
          role?: string | null
          lang?: string | null
          duo?: boolean
          data?: Json
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          created_at?: string
        }
        Update: {
          id?: number
          session_id?: string
          event?: string
          role?: string | null
          lang?: string | null
          duo?: boolean
          data?: Json
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          created_at?: string
        }
        Relationships: []
      }
      brain_unlock_settings: {
        Row: {
          id: number
          settings: Json
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: number
          settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: number
          settings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      brain_unlock_followups: {
        Row: {
          id: string
          lead_id: string
          step: string
          due_at: string
          status: string
          reason: string | null
          attempts: number
          sent_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          lead_id: string
          step: string
          due_at: string
          status?: string
          reason?: string | null
          attempts?: number
          sent_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          lead_id?: string
          step?: string
          due_at?: string
          status?: string
          reason?: string | null
          attempts?: number
          sent_at?: string | null
          created_at?: string
        }
        Relationships: []
      }
      bt_progress: {
        Row: {
          session_id: string
          token: string | null
          contact_id: string | null
          ref: string | null
          lang: string
          role: string | null
          phases_done: number
          facts: Json
          card_url: string | null
          created_at: string
          updated_at: string
          sent_partial_at: string | null
          sent_full_at: string | null
          send_result: string | null
        }
        Insert: {
          session_id: string
          token?: string | null
          contact_id?: string | null
          ref?: string | null
          lang?: string
          role?: string | null
          phases_done?: number
          facts?: Json
          card_url?: string | null
          created_at?: string
          updated_at?: string
          sent_partial_at?: string | null
          sent_full_at?: string | null
          send_result?: string | null
        }
        Update: {
          session_id?: string
          token?: string | null
          contact_id?: string | null
          ref?: string | null
          lang?: string
          role?: string | null
          phases_done?: number
          facts?: Json
          card_url?: string | null
          created_at?: string
          updated_at?: string
          sent_partial_at?: string | null
          sent_full_at?: string | null
          send_result?: string | null
        }
        Relationships: []
      }
      v4_leads: {
        Row: {
          id: string
          name: string
          whatsapp: string
          city: string | null
          consent: boolean
          page: string
          lang: string
          utm_source: string | null
          utm_medium: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_term: string | null
          ref: string | null
          template_status: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          whatsapp: string
          city?: string | null
          consent?: boolean
          page: string
          lang?: string
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_term?: string | null
          ref?: string | null
          template_status?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          whatsapp?: string
          city?: string | null
          consent?: boolean
          page?: string
          lang?: string
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_term?: string | null
          ref?: string | null
          template_status?: string
          created_at?: string
        }
        Relationships: []
      }
      v4_payments: {
        Row: {
          razorpay_payment_id: string
          product: string | null
          amount_inr: number | null
          currency: string | null
          status: string | null
          utm_source: string | null
          utm_medium: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_term: string | null
          ref: string | null
          page: string | null
          captured_at: string | null
          capi_sent_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          razorpay_payment_id: string
          product?: string | null
          amount_inr?: number | null
          currency?: string | null
          status?: string | null
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_term?: string | null
          ref?: string | null
          page?: string | null
          captured_at?: string | null
          capi_sent_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          razorpay_payment_id?: string
          product?: string | null
          amount_inr?: number | null
          currency?: string | null
          status?: string | null
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_term?: string | null
          ref?: string | null
          page?: string | null
          captured_at?: string | null
          capi_sent_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      wa_contacts: {
        Row: {
          id: string
          wa_id: string
          name: string | null
          bt_token: string | null
        }
        Insert: {
          id?: string
          wa_id: string
          name?: string | null
          bt_token?: string | null
        }
        Update: {
          id?: string
          wa_id?: string
          name?: string | null
          bt_token?: string | null
        }
        Relationships: []
      }
      whatsapp_opt_outs: {
        Row: {
          whatsapp_number: string
          created_at: string
        }
        Insert: {
          whatsapp_number: string
          created_at?: string
        }
        Update: {
          whatsapp_number?: string
          created_at?: string
        }
        Relationships: []
      }
      speed_test_results: {
        Row: {
          email: string | null
          role: string | null
          class_band: string | null
          brain_type: string | null
          unlock_score: number | null
          duo: boolean
          details: Json | null
          session_id: string | null
          lead_status: string
          lead_status_updated_at: string | null
          test_kind: string
          retention_correct: number | null
          memory_correct: number | null
          profile_type: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          comprehension_percent: number
          created_at: string
          effective_wpm: number
          first_name: string | null
          id: string
          lang: string
          passage_id: string
          status: string
          whatsapp_number: string | null
          wpm: number
        }
        Insert: {
          email?: string | null
          role?: string | null
          class_band?: string | null
          brain_type?: string | null
          unlock_score?: number | null
          duo?: boolean
          details?: Json | null
          session_id?: string | null
          lead_status?: string
          lead_status_updated_at?: string | null
          test_kind?: string
          retention_correct?: number | null
          memory_correct?: number | null
          profile_type?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          comprehension_percent: number
          created_at?: string
          effective_wpm: number
          first_name?: string | null
          id?: string
          lang: string
          passage_id: string
          status: string
          whatsapp_number?: string | null
          wpm: number
        }
        Update: {
          email?: string | null
          role?: string | null
          class_band?: string | null
          brain_type?: string | null
          unlock_score?: number | null
          duo?: boolean
          details?: Json | null
          session_id?: string | null
          lead_status?: string
          lead_status_updated_at?: string | null
          test_kind?: string
          retention_correct?: number | null
          memory_correct?: number | null
          profile_type?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          comprehension_percent?: number
          created_at?: string
          effective_wpm?: number
          first_name?: string | null
          id?: string
          lang?: string
          passage_id?: string
          status?: string
          whatsapp_number?: string | null
          wpm?: number
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          canceled_at: string | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          family_id: string | null
          id: string
          plan_id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          family_id?: string | null
          id?: string
          plan_id: string
          status: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          canceled_at?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          family_id?: string | null
          id?: string
          plan_id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      tratak_mission_sessions: {
        Row: {
          analyzer_data: Json | null
          completed: boolean
          duration_seconds: number
          id: string
          level_number: number | null
          mission_id: string
          observation_notes: string | null
          occurred_at: string
          reflection_response: string | null
          user_id: string
          xp_earned: number
        }
        Insert: {
          analyzer_data?: Json | null
          completed?: boolean
          duration_seconds: number
          id?: string
          level_number?: number | null
          mission_id: string
          observation_notes?: string | null
          occurred_at?: string
          reflection_response?: string | null
          user_id: string
          xp_earned?: number
        }
        Update: {
          analyzer_data?: Json | null
          completed?: boolean
          duration_seconds?: number
          id?: string
          level_number?: number | null
          mission_id?: string
          observation_notes?: string | null
          occurred_at?: string
          reflection_response?: string | null
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      universal_learning_objects: {
        Row: {
          created_at: string
          data: Json
          document_id: string
          id: string
          ulo_id: string
          ulo_version_revision: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          data: Json
          document_id: string
          id?: string
          ulo_id: string
          ulo_version_revision: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          data?: Json
          document_id?: string
          id?: string
          ulo_id?: string
          ulo_version_revision?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "universal_learning_objects_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          family_id: string | null
          id: string
          role_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          family_id?: string | null
          id?: string
          role_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          family_id?: string | null
          id?: string
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      visual_preparation_sessions: {
        Row: {
          completed: boolean
          duration_seconds: number
          id: string
          occurred_at: string
          user_id: string
        }
        Insert: {
          completed?: boolean
          duration_seconds: number
          id?: string
          occurred_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          duration_seconds?: number
          id?: string
          occurred_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_pending_access: { Args: { p_user: string }; Returns: number }
      is_active_family_member: {
        Args: { p_family_id: string }
        Returns: boolean
      }
      is_active_school_member: {
        Args: { p_school_id: string }
        Returns: boolean
      }
      is_active_student: { Args: { p_school_id: string }; Returns: boolean }
      is_class_student: { Args: { p_class_id: string }; Returns: boolean }
      is_class_teacher: { Args: { p_class_id: string }; Returns: boolean }
      is_franchise_partner: { Args: never; Returns: boolean }
      is_school_admin: { Args: { p_school_id: string }; Returns: boolean }
      is_school_admin_for_class: {
        Args: { p_class_id: string }
        Returns: boolean
      }
      is_tenant_admin: { Args: never; Returns: boolean }
      shares_family_with: {
        Args: { p_target_user_id: string }
        Returns: boolean
      }
      shares_school_with: {
        Args: { p_target_user_id: string }
        Returns: boolean
      }
      transfer_learner_progress: {
        Args: { p_from: string; p_to: string; p_by: string; p_from_email: string; p_to_email: string }
        Returns: Json
      }
      user_id_by_email: { Args: { p_email: string }; Returns: string }
      verify_certificate: {
        Args: { p_token: string }
        Returns: {
          certificate_id: string
          course_id: string
          course_slug: string
          course_title: string
          issued_at: string
          student_name: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const
