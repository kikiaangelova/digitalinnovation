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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_feedback_cache: {
        Row: {
          created_at: string
          feedback_type: string
          id: string
          input_hash: string
          lang: string
          response: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          feedback_type: string
          id?: string
          input_hash: string
          lang?: string
          response: NonNullable<Json>
          user_id: string
        }
        Update: {
          created_at?: string
          feedback_type?: string
          id?: string
          input_hash?: string
          lang?: string
          response?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      ai_rate_limits: {
        Row: {
          feedback_type: string
          id: string
          requested_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          feedback_type: string
          id?: string
          requested_at?: string
          user_id: string
        }
        Update: {
          feedback_type?: string
          id?: string
          requested_at?: string
          user_id?: string
        }
        Relationships: []
      }
      answer_history: {
        Row: {
          answer_text: string
          case_id: string
          created_at: string
          id: string
          question_id: string
          user_id: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          answer_text?: string
          case_id: string
          created_at?: string
          id?: string
          question_id: string
          user_id: string
          version_number: number
        }
        Update: {
          answer_text?: string
          case_id?: string
          created_at?: string
          id?: string
          question_id?: string
          user_id?: string
          version_number?: number
        }
        Relationships: []
      }
      assessment_questions: {
        Row: {
          assessment_id: string
          competency_id: string | null
          correct_answer: string | null
          created_at: string
          id: string
          model_answer: string | null
          options: Json | null
          points: number
          prompt: string
          question_order: number
          rubric: string | null
          type: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          competency_id?: string | null
          correct_answer?: string | null
          created_at?: string
          id?: string
          model_answer?: string | null
          options?: Json | null
          points?: number
          prompt: string
          question_order?: number
          rubric?: string | null
          type?: string
        }
        Update: {
          assessment_id?: string
          competency_id?: string | null
          correct_answer?: string | null
          created_at?: string
          id?: string
          model_answer?: string | null
          options?: Json | null
          points?: number
          prompt?: string
          question_order?: number
          rubric?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_questions_competency_id_fkey"
            columns: ["competency_id"]
            isOneToOne: false
            referencedRelation: "competencies"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          published: boolean
          settings_json: Json | null
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          published?: boolean
          settings_json?: Json | null
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          published?: boolean
          settings_json?: Json | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      assignments: {
        Row: {
          assessment_id: string | null
          assignment_type: string
          case_study_id: string | null
          cohort_id: string
          created_at: string
          created_by: string | null
          due_at: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          assignment_type?: string
          case_study_id?: string | null
          cohort_id: string
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          id?: string
        }
        Update: {
          assessment_id?: string | null
          assignment_type?: string
          case_study_id?: string | null
          cohort_id?: string
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_case_study_id_fkey"
            columns: ["case_study_id"]
            isOneToOne: false
            referencedRelation: "case_studies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      badges: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      case_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          case_study_id: string
          cohort_id: string | null
          due_date: string | null
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          case_study_id: string
          cohort_id?: string | null
          due_date?: string | null
          id?: string
          user_id?: string | null
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          case_study_id?: string
          cohort_id?: string | null
          due_date?: string | null
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "case_assignments_case_study_id_fkey"
            columns: ["case_study_id"]
            isOneToOne: false
            referencedRelation: "case_studies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_assignments_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      case_consequences: {
        Row: {
          case_id: string
          choice_key: string
          choice_label: string
          choice_label_bg: string | null
          created_at: string
          explanation: string
          explanation_bg: string | null
          id: string
          month_12_summary: NonNullable<Json>
          month_6_summary: NonNullable<Json>
          real_world_link: string | null
          real_world_link_bg: string | null
          tradeoff_scores: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          case_id: string
          choice_key: string
          choice_label?: string
          choice_label_bg?: string | null
          created_at?: string
          explanation?: string
          explanation_bg?: string | null
          id?: string
          month_12_summary?: NonNullable<Json>
          month_6_summary?: NonNullable<Json>
          real_world_link?: string | null
          real_world_link_bg?: string | null
          tradeoff_scores?: NonNullable<Json>
        }
        Update: {
          case_id?: string
          choice_key?: string
          choice_label?: string
          choice_label_bg?: string | null
          created_at?: string
          explanation?: string
          explanation_bg?: string | null
          id?: string
          month_12_summary?: NonNullable<Json>
          month_6_summary?: NonNullable<Json>
          real_world_link?: string | null
          real_world_link_bg?: string | null
          tradeoff_scores?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "case_consequences_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "case_studies"
            referencedColumns: ["id"]
          },
        ]
      }
      case_reflections: {
        Row: {
          case_id: string
          created_at: string
          id: string
          reflection_text: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          id?: string
          reflection_text?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          case_id?: string
          created_at?: string
          id?: string
          reflection_text?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_reflections_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "case_studies"
            referencedColumns: ["id"]
          },
        ]
      }
      case_sessions: {
        Row: {
          answers: NonNullable<Json>
          case_id: string
          chosen_strategy: string | null
          completion_status: string
          consequence_reflection: string | null
          created_at: string
          current_step: number
          id: string
          last_saved: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          case_id: string
          chosen_strategy?: string | null
          completion_status?: string
          consequence_reflection?: string | null
          created_at?: string
          current_step?: number
          id?: string
          last_saved?: string
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          answers?: NonNullable<Json>
          case_id?: string
          chosen_strategy?: string | null
          completion_status?: string
          consequence_reflection?: string | null
          created_at?: string
          current_step?: number
          id?: string
          last_saved?: string
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      case_steps: {
        Row: {
          case_study_id: string
          created_at: string
          exhibit_text: string | null
          exhibit_text_bg: string | null
          id: string
          narrative: string | null
          narrative_bg: string | null
          step_order: number
          title: string
          title_bg: string | null
        }
        ComputedFields: never
        Insert: {
          case_study_id: string
          created_at?: string
          exhibit_text?: string | null
          exhibit_text_bg?: string | null
          id?: string
          narrative?: string | null
          narrative_bg?: string | null
          step_order: number
          title: string
          title_bg?: string | null
        }
        Update: {
          case_study_id?: string
          created_at?: string
          exhibit_text?: string | null
          exhibit_text_bg?: string | null
          id?: string
          narrative?: string | null
          narrative_bg?: string | null
          step_order?: number
          title?: string
          title_bg?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "case_steps_case_study_id_fkey"
            columns: ["case_study_id"]
            isOneToOne: false
            referencedRelation: "case_studies"
            referencedColumns: ["id"]
          },
        ]
      }
      case_studies: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          description_bg: string | null
          difficulty: Database["public"]["Enums"]["case_difficulty"]
          est_minutes: number | null
          id: string
          outcomes: string[] | null
          outcomes_bg: string[] | null
          published: boolean
          reading_button_label: string | null
          reading_title: string | null
          reading_url: string | null
          title: string
          title_bg: string | null
          topic: string | null
          topic_bg: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          description_bg?: string | null
          difficulty?: Database["public"]["Enums"]["case_difficulty"]
          est_minutes?: number | null
          id?: string
          outcomes?: string[] | null
          outcomes_bg?: string[] | null
          published?: boolean
          reading_button_label?: string | null
          reading_title?: string | null
          reading_url?: string | null
          title: string
          title_bg?: string | null
          topic?: string | null
          topic_bg?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          description_bg?: string | null
          difficulty?: Database["public"]["Enums"]["case_difficulty"]
          est_minutes?: number | null
          id?: string
          outcomes?: string[] | null
          outcomes_bg?: string[] | null
          published?: boolean
          reading_button_label?: string | null
          reading_title?: string | null
          reading_url?: string | null
          title?: string
          title_bg?: string | null
          topic?: string | null
          topic_bg?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      challenge_responses: {
        Row: {
          ai_feedback: string
          ai_feedback_bg: string | null
          challenge_id: string
          id: string
          responded_at: string
          selected_option: number
          time_taken_seconds: number | null
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: string
          ai_feedback_bg?: string | null
          challenge_id: string
          id?: string
          responded_at?: string
          selected_option?: number
          time_taken_seconds?: number | null
          user_id: string
          xp_earned?: number
        }
        Update: {
          ai_feedback?: string
          ai_feedback_bg?: string | null
          challenge_id?: string
          id?: string
          responded_at?: string
          selected_option?: number
          time_taken_seconds?: number | null
          user_id?: string
          xp_earned?: number
        }
        Relationships: [
          {
            foreignKeyName: "challenge_responses_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      challenges: {
        Row: {
          active_from: string
          active_until: string | null
          correct_reasoning: string
          correct_reasoning_bg: string | null
          created_at: string
          difficulty: string
          id: string
          options: NonNullable<Json>
          scenario: string
          scenario_bg: string | null
          time_limit_seconds: number | null
          title: string
          title_bg: string | null
          type: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          active_from?: string
          active_until?: string | null
          correct_reasoning?: string
          correct_reasoning_bg?: string | null
          created_at?: string
          difficulty?: string
          id?: string
          options?: NonNullable<Json>
          scenario?: string
          scenario_bg?: string | null
          time_limit_seconds?: number | null
          title?: string
          title_bg?: string | null
          type?: string
          xp_reward?: number
        }
        Update: {
          active_from?: string
          active_until?: string | null
          correct_reasoning?: string
          correct_reasoning_bg?: string | null
          created_at?: string
          difficulty?: string
          id?: string
          options?: NonNullable<Json>
          scenario?: string
          scenario_bg?: string | null
          time_limit_seconds?: number | null
          title?: string
          title_bg?: string | null
          type?: string
          xp_reward?: number
        }
        Relationships: []
      }
      classroom_assignments: {
        Row: {
          assigned_by: string
          assignment_type: string
          case_id: string | null
          classroom_id: string
          created_at: string
          due_date: string | null
          id: string
          journey_stage: number | null
          module_slug: string | null
          note: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_by: string
          assignment_type: string
          case_id?: string | null
          classroom_id: string
          created_at?: string
          due_date?: string | null
          id?: string
          journey_stage?: number | null
          module_slug?: string | null
          note?: string | null
        }
        Update: {
          assigned_by?: string
          assignment_type?: string
          case_id?: string | null
          classroom_id?: string
          created_at?: string
          due_date?: string | null
          id?: string
          journey_stage?: number | null
          module_slug?: string | null
          note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "classroom_assignments_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      classroom_students: {
        Row: {
          classroom_id: string
          id: string
          joined_at: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          classroom_id: string
          id?: string
          joined_at?: string
          student_id: string
        }
        Update: {
          classroom_id?: string
          id?: string
          joined_at?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "classroom_students_classroom_id_fkey"
            columns: ["classroom_id"]
            isOneToOne: false
            referencedRelation: "classrooms"
            referencedColumns: ["id"]
          },
        ]
      }
      classrooms: {
        Row: {
          class_code: string
          created_at: string
          id: string
          invite_link: string | null
          is_active: boolean
          name: string
          subject_key: string | null
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          class_code: string
          created_at?: string
          id?: string
          invite_link?: string | null
          is_active?: boolean
          name: string
          subject_key?: string | null
          teacher_id: string
          updated_at?: string
        }
        Update: {
          class_code?: string
          created_at?: string
          id?: string
          invite_link?: string | null
          is_active?: boolean
          name?: string
          subject_key?: string | null
          teacher_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      cohort_members: {
        Row: {
          cohort_id: string
          id: string
          joined_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cohort_id: string
          id?: string
          joined_at?: string
          user_id: string
        }
        Update: {
          cohort_id?: string
          id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cohort_members_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      cohorts: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      competencies: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      course_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          metadata: Json | null
          module: string
          module_id: string | null
          score: number | null
          started_at: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          module: string
          module_id?: string | null
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          module?: string
          module_id?: string | null
          score?: number | null
          started_at?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      final_exam_results: {
        Row: {
          ai_feedback: Json | null
          case_analysis_answer: string
          case_analysis_score: number
          created_at: string
          id: string
          max_score: number
          passed: boolean
          reflection_answer: string
          reflection_score: number
          startup_concept_answer: string
          startup_concept_score: number
          strategic_decision_answer: string
          strategic_decision_score: number
          total_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: Json | null
          case_analysis_answer?: string
          case_analysis_score?: number
          created_at?: string
          id?: string
          max_score?: number
          passed?: boolean
          reflection_answer?: string
          reflection_score?: number
          startup_concept_answer?: string
          startup_concept_score?: number
          strategic_decision_answer?: string
          strategic_decision_score?: number
          total_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_feedback?: Json | null
          case_analysis_answer?: string
          case_analysis_score?: number
          created_at?: string
          id?: string
          max_score?: number
          passed?: boolean
          reflection_answer?: string
          reflection_score?: number
          startup_concept_answer?: string
          startup_concept_score?: number
          strategic_decision_answer?: string
          strategic_decision_score?: number
          total_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      hypotheses: {
        Row: {
          context_id: string
          context_type: string
          created_at: string
          hypothesis_text: string
          id: string
          user_id: string
          validation_note: string | null
          was_validated: boolean | null
        }
        ComputedFields: never
        Insert: {
          context_id: string
          context_type: string
          created_at?: string
          hypothesis_text: string
          id?: string
          user_id: string
          validation_note?: string | null
          was_validated?: boolean | null
        }
        Update: {
          context_id?: string
          context_type?: string
          created_at?: string
          hypothesis_text?: string
          id?: string
          user_id?: string
          validation_note?: string | null
          was_validated?: boolean | null
        }
        Relationships: []
      }
      learning_module_responses: {
        Row: {
          analytical_answer: string
          analytical_score: number
          application_answer: string
          application_score: number
          completed_at: string | null
          concept_score: number
          created_at: string
          id: string
          module_id: string
          quiz_answers: NonNullable<Json>
          quiz_max: number
          quiz_score: number
          strategic_score: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analytical_answer?: string
          analytical_score?: number
          application_answer?: string
          application_score?: number
          completed_at?: string | null
          concept_score?: number
          created_at?: string
          id?: string
          module_id: string
          quiz_answers?: NonNullable<Json>
          quiz_max?: number
          quiz_score?: number
          strategic_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          analytical_answer?: string
          analytical_score?: number
          application_answer?: string
          application_score?: number
          completed_at?: string | null
          concept_score?: number
          created_at?: string
          id?: string
          module_id?: string
          quiz_answers?: NonNullable<Json>
          quiz_max?: number
          quiz_score?: number
          strategic_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_module_responses_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "learning_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_modules: {
        Row: {
          analytical_question_bg: string
          analytical_question_en: string
          application_question_bg: string
          application_question_en: string
          created_at: string
          display_order: number
          id: string
          quiz_questions: NonNullable<Json>
          slug: string
          subject_key: string | null
          theory_bg: string
          theory_en: string
          title_bg: string
          title_en: string
        }
        ComputedFields: never
        Insert: {
          analytical_question_bg?: string
          analytical_question_en?: string
          application_question_bg?: string
          application_question_en?: string
          created_at?: string
          display_order?: number
          id?: string
          quiz_questions?: NonNullable<Json>
          slug: string
          subject_key?: string | null
          theory_bg?: string
          theory_en?: string
          title_bg: string
          title_en: string
        }
        Update: {
          analytical_question_bg?: string
          analytical_question_en?: string
          application_question_bg?: string
          application_question_en?: string
          created_at?: string
          display_order?: number
          id?: string
          quiz_questions?: NonNullable<Json>
          slug?: string
          subject_key?: string | null
          theory_bg?: string
          theory_en?: string
          title_bg?: string
          title_en?: string
        }
        Relationships: []
      }
      peer_review_assignments: {
        Row: {
          assigned_at: string
          completed_at: string | null
          id: string
          reviewee_user_id: string
          reviewer_user_id: string
          status: string
          submission_id: string | null
          target_id: string
          target_type: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          completed_at?: string | null
          id?: string
          reviewee_user_id: string
          reviewer_user_id: string
          status?: string
          submission_id?: string | null
          target_id: string
          target_type?: string
        }
        Update: {
          assigned_at?: string
          completed_at?: string | null
          id?: string
          reviewee_user_id?: string
          reviewer_user_id?: string
          status?: string
          submission_id?: string | null
          target_id?: string
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "peer_review_assignments_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      peer_reviews: {
        Row: {
          average_score: number | null
          clarity_score: number | null
          collaboration_score: number | null
          comments: string | null
          created_at: string
          feasibility_score: number | null
          id: string
          innovation_score: number | null
          market_potential_score: number | null
          participation_score: number | null
          problem_importance_score: number | null
          quality_score: number | null
          reviewee_user_id: string
          reviewer_user_id: string
          submission_id: string
          target_id: string | null
          target_type: string
          teacher_override_score: number | null
        }
        ComputedFields: never
        Insert: {
          average_score?: never
          clarity_score?: number | null
          collaboration_score?: number | null
          comments?: string | null
          created_at?: string
          feasibility_score?: number | null
          id?: string
          innovation_score?: number | null
          market_potential_score?: number | null
          participation_score?: number | null
          problem_importance_score?: number | null
          quality_score?: number | null
          reviewee_user_id: string
          reviewer_user_id: string
          submission_id: string
          target_id?: string | null
          target_type?: string
          teacher_override_score?: number | null
        }
        Update: {
          average_score?: never
          clarity_score?: number | null
          collaboration_score?: number | null
          comments?: string | null
          created_at?: string
          feasibility_score?: number | null
          id?: string
          innovation_score?: number | null
          market_potential_score?: number | null
          participation_score?: number | null
          problem_importance_score?: number | null
          quality_score?: number | null
          reviewee_user_id?: string
          reviewer_user_id?: string
          submission_id?: string
          target_id?: string | null
          target_type?: string
          teacher_override_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "peer_reviews_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          applied_at: string | null
          approved_at: string | null
          approved_by: string | null
          avatar_style: string
          avatar_url: string | null
          class_name: string | null
          cohort_id: string | null
          consent_given: boolean
          consent_given_at: string | null
          consent_version: string | null
          created_at: string
          data_retention_until: string | null
          display_name: string | null
          full_name: string | null
          hypotheses_failed: number
          hypotheses_validated: number
          id: string
          institution: string | null
          interests: string[] | null
          leaderboard_visible: boolean
          links_json: Json | null
          onboarding_completed: boolean
          profile_visible: boolean | null
          school_name: string | null
          skills_tags: string[] | null
          total_xp: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          approved_at?: string | null
          approved_by?: string | null
          avatar_style?: string
          avatar_url?: string | null
          class_name?: string | null
          cohort_id?: string | null
          consent_given?: boolean
          consent_given_at?: string | null
          consent_version?: string | null
          created_at?: string
          data_retention_until?: string | null
          display_name?: string | null
          full_name?: string | null
          hypotheses_failed?: number
          hypotheses_validated?: number
          id?: string
          institution?: string | null
          interests?: string[] | null
          leaderboard_visible?: boolean
          links_json?: Json | null
          onboarding_completed?: boolean
          profile_visible?: boolean | null
          school_name?: string | null
          skills_tags?: string[] | null
          total_xp?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          applied_at?: string | null
          approved_at?: string | null
          approved_by?: string | null
          avatar_style?: string
          avatar_url?: string | null
          class_name?: string | null
          cohort_id?: string | null
          consent_given?: boolean
          consent_given_at?: string | null
          consent_version?: string | null
          created_at?: string
          data_retention_until?: string | null
          display_name?: string | null
          full_name?: string | null
          hypotheses_failed?: number
          hypotheses_validated?: number
          id?: string
          institution?: string | null
          interests?: string[] | null
          leaderboard_visible?: boolean
          links_json?: Json | null
          onboarding_completed?: boolean
          profile_visible?: boolean | null
          school_name?: string | null
          skills_tags?: string[] | null
          total_xp?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      questions: {
        Row: {
          case_step_id: string
          competency_id: string | null
          correct_answer: string | null
          created_at: string
          id: string
          model_answer: string | null
          options: Json | null
          points: number
          prompt: string
          prompt_bg: string | null
          question_order: number
          rubric: string | null
          type: Database["public"]["Enums"]["question_type"]
        }
        ComputedFields: never
        Insert: {
          case_step_id: string
          competency_id?: string | null
          correct_answer?: string | null
          created_at?: string
          id?: string
          model_answer?: string | null
          options?: Json | null
          points?: number
          prompt: string
          prompt_bg?: string | null
          question_order: number
          rubric?: string | null
          type: Database["public"]["Enums"]["question_type"]
        }
        Update: {
          case_step_id?: string
          competency_id?: string | null
          correct_answer?: string | null
          created_at?: string
          id?: string
          model_answer?: string | null
          options?: Json | null
          points?: number
          prompt?: string
          prompt_bg?: string | null
          question_order?: number
          rubric?: string | null
          type?: Database["public"]["Enums"]["question_type"]
        }
        Relationships: [
          {
            foreignKeyName: "questions_case_step_id_fkey"
            columns: ["case_step_id"]
            isOneToOne: false
            referencedRelation: "case_steps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "questions_competency_id_fkey"
            columns: ["competency_id"]
            isOneToOne: false
            referencedRelation: "competencies"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_results: {
        Row: {
          category: string | null
          correct_count: number
          created_at: string
          id: string
          max_score: number
          questions_count: number
          quiz_type: string
          score: number
          user_id: string
          xp_earned: number
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          correct_count?: number
          created_at?: string
          id?: string
          max_score?: number
          questions_count?: number
          quiz_type?: string
          score?: number
          user_id: string
          xp_earned?: number
        }
        Update: {
          category?: string | null
          correct_count?: number
          created_at?: string
          id?: string
          max_score?: number
          questions_count?: number
          quiz_type?: string
          score?: number
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      responses: {
        Row: {
          answer: Json | null
          auto_graded: boolean | null
          created_at: string
          feedback: string | null
          id: string
          question_id: string
          score: number | null
          submission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer?: Json | null
          auto_graded?: boolean | null
          created_at?: string
          feedback?: string | null
          id?: string
          question_id: string
          score?: number | null
          submission_id: string
          updated_at?: string
        }
        Update: {
          answer?: Json | null
          auto_graded?: boolean | null
          created_at?: string
          feedback?: string | null
          id?: string
          question_id?: string
          score?: number | null
          submission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "responses_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "responses_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      role_change_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          id: string
          new_role: string | null
          old_role: string | null
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_role?: string | null
          old_role?: string | null
          target_user_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_role?: string | null
          old_role?: string | null
          target_user_id?: string
        }
        Relationships: []
      }
      simulator_experiments: {
        Row: {
          cost_spent: number | null
          created_at: string
          cycle: number
          experiment_type: string
          id: string
          result_detail: Json | null
          result_type: string | null
          simulation_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cost_spent?: number | null
          created_at?: string
          cycle?: number
          experiment_type: string
          id?: string
          result_detail?: Json | null
          result_type?: string | null
          simulation_id: string
          user_id: string
        }
        Update: {
          cost_spent?: number | null
          created_at?: string
          cycle?: number
          experiment_type?: string
          id?: string
          result_detail?: Json | null
          result_type?: string | null
          simulation_id?: string
          user_id?: string
        }
        Relationships: []
      }
      simulator_progress: {
        Row: {
          created_at: string
          current_week: number
          decisions: NonNullable<Json>
          grade: string | null
          id: string
          is_complete: boolean
          kpis: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_week?: number
          decisions?: NonNullable<Json>
          grade?: string | null
          id?: string
          is_complete?: boolean
          kpis?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_week?: number
          decisions?: NonNullable<Json>
          grade?: string | null
          id?: string
          is_complete?: boolean
          kpis?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      startup_project_versions: {
        Row: {
          business_model: string
          competitor_analysis: string
          created_at: string
          customer: string
          digital_product: string
          final_pitch: string
          growth_strategy: string
          id: string
          industry: string
          industry_analysis: string
          problem: string
          project_id: string
          user_id: string
          value_proposition: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          business_model?: string
          competitor_analysis?: string
          created_at?: string
          customer?: string
          digital_product?: string
          final_pitch?: string
          growth_strategy?: string
          id?: string
          industry?: string
          industry_analysis?: string
          problem?: string
          project_id: string
          user_id: string
          value_proposition?: string
          version_number?: number
        }
        Update: {
          business_model?: string
          competitor_analysis?: string
          created_at?: string
          customer?: string
          digital_product?: string
          final_pitch?: string
          growth_strategy?: string
          id?: string
          industry?: string
          industry_analysis?: string
          problem?: string
          project_id?: string
          user_id?: string
          value_proposition?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "fk_project"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "startup_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      startup_projects: {
        Row: {
          bmc_channels: string
          bmc_cost_structure: string
          bmc_customer_relationships: string
          bmc_customer_segments: string
          bmc_key_activities: string
          bmc_key_partners: string
          bmc_key_resources: string
          bmc_revenue_streams: string
          bmc_value_proposition: string
          business_model: string
          competitor_analysis: string
          created_at: string
          customer: string
          digital_product: string
          final_pitch: string
          growth_strategy: string
          id: string
          industry: string
          industry_analysis: string
          is_submitted: boolean
          problem: string
          problem_validation: Json | null
          submitted_at: string | null
          updated_at: string
          user_id: string
          value_proposition: string
        }
        ComputedFields: never
        Insert: {
          bmc_channels?: string
          bmc_cost_structure?: string
          bmc_customer_relationships?: string
          bmc_customer_segments?: string
          bmc_key_activities?: string
          bmc_key_partners?: string
          bmc_key_resources?: string
          bmc_revenue_streams?: string
          bmc_value_proposition?: string
          business_model?: string
          competitor_analysis?: string
          created_at?: string
          customer?: string
          digital_product?: string
          final_pitch?: string
          growth_strategy?: string
          id?: string
          industry?: string
          industry_analysis?: string
          is_submitted?: boolean
          problem?: string
          problem_validation?: Json | null
          submitted_at?: string | null
          updated_at?: string
          user_id: string
          value_proposition?: string
        }
        Update: {
          bmc_channels?: string
          bmc_cost_structure?: string
          bmc_customer_relationships?: string
          bmc_customer_segments?: string
          bmc_key_activities?: string
          bmc_key_partners?: string
          bmc_key_resources?: string
          bmc_revenue_streams?: string
          bmc_value_proposition?: string
          business_model?: string
          competitor_analysis?: string
          created_at?: string
          customer?: string
          digital_product?: string
          final_pitch?: string
          growth_strategy?: string
          id?: string
          industry?: string
          industry_analysis?: string
          is_submitted?: boolean
          problem?: string
          problem_validation?: Json | null
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
          value_proposition?: string
        }
        Relationships: []
      }
      submissions: {
        Row: {
          assessment_id: string | null
          case_study_id: string
          created_at: string
          id: string
          is_draft: boolean
          max_score: number | null
          started_at: string | null
          submitted_at: string | null
          team_id: string | null
          total_score: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id?: string | null
          case_study_id: string
          created_at?: string
          id?: string
          is_draft?: boolean
          max_score?: number | null
          started_at?: string | null
          submitted_at?: string | null
          team_id?: string | null
          total_score?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_id?: string | null
          case_study_id?: string
          created_at?: string
          id?: string
          is_draft?: boolean
          max_score?: number | null
          started_at?: string | null
          submitted_at?: string | null
          team_id?: string | null
          total_score?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_case_study_id_fkey"
            columns: ["case_study_id"]
            isOneToOne: false
            referencedRelation: "case_studies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submissions_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teacher_feedback: {
        Row: {
          comment: string
          created_at: string
          id: string
          student_id: string
          target_id: string
          target_type: string
          teacher_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string
          created_at?: string
          id?: string
          student_id: string
          target_id: string
          target_type: string
          teacher_id: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          student_id?: string
          target_id?: string
          target_type?: string
          teacher_id?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          id: string
          joined_at: string
          role: string
          team_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          role?: string
          team_id: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          role?: string
          team_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          cohort_id: string | null
          created_at: string
          created_by: string | null
          id: string
          join_code: string | null
          name: string
        }
        ComputedFields: never
        Insert: {
          cohort_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          join_code?: string | null
          name: string
        }
        Update: {
          cohort_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          join_code?: string | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "teams_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          badge_id: string
          earned_at?: string
          id?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_badges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      xp_ledger: {
        Row: {
          action: string
          context_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          user_id: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          action: string
          context_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id: string
          xp?: number
        }
        Update: {
          action?: string
          context_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id?: string
          xp?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_user_xp: { Args: { _user_id: string; _xp: number }; Returns: number }
      apply_signup_role_intent: {
        Args: { _class_name?: string; _institution?: string; _intent: string }
        Returns: string
      }
      generate_class_code: { Args: Record<PropertyKey, never>; Returns: string }
      get_assessment_results_questions: {
        Args: { _assessment_id: string }
        Returns: {
          competency_id: string
          correct_answer: string
          id: string
          model_answer: string
          points: number
          prompt: string
          question_order: number
          type: string
        }[]
      }
      get_case_results_questions: {
        Args: { _case_study_id: string }
        Returns: {
          case_step_id: string
          correct_answer: string
          id: string
          model_answer: string
          points: number
          prompt: string
          question_order: number
          rubric: string
          type: string
        }[]
      }
      get_cohort_classmates: {
        Args: { _user_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          skills_tags: string[]
          user_id: string
        }[]
      }
      get_leaderboard: {
        Args: { _limit?: number }
        Returns: {
          display_name: string
          total_xp: number
          user_id: string
        }[]
      }
      get_my_classroom_assignments: {
        Args: Record<PropertyKey, never>
        Returns: {
          assignment_type: string
          case_id: string
          classroom_id: string
          classroom_name: string
          created_at: string
          due_date: string
          id: string
          journey_stage: number
          module_slug: string
          note: string
          subject_key: string
        }[]
      }
      get_my_classroom_summaries: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          is_active: boolean
          name: string
          subject_key: string
          teacher_display_name: string
        }[]
      }
      get_player_assessment_questions: {
        Args: { _assessment_id: string }
        Returns: {
          competency_id: string
          id: string
          options: Json
          points: number
          prompt: string
          question_order: number
          type: string
        }[]
      }
      get_player_questions: {
        Args: { _case_study_id: string }
        Returns: {
          case_step_id: string
          id: string
          options: Json
          points: number
          prompt: string
          prompt_bg: string
          question_order: number
          type: string
        }[]
      }
      get_registered_user_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_user_cohort_id: { Args: { _user_id: string }; Returns: string }
      get_weekly_leaderboard: {
        Args: { _limit?: number }
        Returns: {
          display_name: string
          total_xp: number
          user_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      join_classroom_with_code: { Args: { _code: string }; Returns: string }
      join_team_with_code: { Args: { _join_code: string }; Returns: string }
      preview_classroom_by_code: {
        Args: { _code: string }
        Returns: {
          already_member: boolean
          id: string
          name: string
          subject_key: string
          teacher_display_name: string
        }[]
      }
      recalculate_all_xp: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      save_exam_draft_answers: {
        Args: {
          p_case_analysis: string
          p_reflection: string
          p_startup_concept: string
          p_strategic_decision: string
        }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "student" | "teacher_pending" | "teacher_verified"
      case_difficulty: "beginner" | "intermediate" | "advanced"
      question_type:
        | "multiple_choice"
        | "ranking"
        | "numeric_allocation"
        | "short_answer"
        | "long_answer"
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
      app_role: ["admin", "student", "teacher_pending", "teacher_verified"],
      case_difficulty: ["beginner", "intermediate", "advanced"],
      question_type: [
        "multiple_choice",
        "ranking",
        "numeric_allocation",
        "short_answer",
        "long_answer",
      ],
    },
  },
} as const
