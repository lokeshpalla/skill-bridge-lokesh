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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      ai_rate_limits: {
        Row: {
          endpoint: string
          id: string
          request_count: number
          user_id: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          endpoint?: string
          id?: string
          request_count?: number
          user_id: string
          window_start?: string
        }
        Update: {
          endpoint?: string
          id?: string
          request_count?: number
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      announcements: {
        Row: {
          active: boolean
          content: string
          created_at: string
          created_by: string
          id: string
          priority: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          content: string
          created_at?: string
          created_by: string
          id?: string
          priority?: string
          title: string
        }
        Update: {
          active?: boolean
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          priority?: string
          title?: string
        }
        Relationships: []
      }
      badges: {
        Row: {
          category: string
          created_at: string
          description: string | null
          icon_emoji: string | null
          id: string
          name: string
          requirement_type: string
          requirement_value: number | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          icon_emoji?: string | null
          id?: string
          name: string
          requirement_type?: string
          requirement_value?: number | null
          xp_reward?: number | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          icon_emoji?: string | null
          id?: string
          name?: string
          requirement_type?: string
          requirement_value?: number | null
          xp_reward?: number | null
        }
        Relationships: []
      }
      challenge_participation: {
        Row: {
          challenge_id: string
          completed: boolean
          completed_at: string | null
          id: string
          joined_at: string
          progress: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_id: string
          completed?: boolean
          completed_at?: string | null
          id?: string
          joined_at?: string
          progress?: number
          user_id: string
        }
        Update: {
          challenge_id?: string
          completed?: boolean
          completed_at?: string | null
          id?: string
          joined_at?: string
          progress?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_participation_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "seasonal_challenges"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          language: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          language?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          language?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      coding_problems: {
        Row: {
          category: string
          created_at: string
          description: string
          difficulty: string
          id: string
          solution: string | null
          starter_code: string | null
          test_cases: NonNullable<Json>
          title: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description: string
          difficulty?: string
          id?: string
          solution?: string | null
          starter_code?: string | null
          test_cases?: NonNullable<Json>
          title: string
          xp_reward?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          difficulty?: string
          id?: string
          solution?: string | null
          starter_code?: string | null
          test_cases?: NonNullable<Json>
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      coding_submissions: {
        Row: {
          code: string
          id: string
          language: string
          problem_id: string
          runtime_ms: number | null
          status: string
          submitted_at: string
          user_id: string
          xp_earned: number | null
        }
        ComputedFields: never
        Insert: {
          code: string
          id?: string
          language?: string
          problem_id: string
          runtime_ms?: number | null
          status?: string
          submitted_at?: string
          user_id: string
          xp_earned?: number | null
        }
        Update: {
          code?: string
          id?: string
          language?: string
          problem_id?: string
          runtime_ms?: number | null
          status?: string
          submitted_at?: string
          user_id?: string
          xp_earned?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "coding_submissions_problem_id_fkey"
            columns: ["problem_id"]
            isOneToOne: false
            referencedRelation: "coding_problems"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coding_submissions_problem_id_fkey"
            columns: ["problem_id"]
            isOneToOne: false
            referencedRelation: "coding_problems_public"
            referencedColumns: ["id"]
          },
        ]
      }
      collaboration_rooms: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          ended_at: string | null
          id: string
          is_active: boolean
          max_participants: number
          meeting_code: string | null
          name: string
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          ended_at?: string | null
          id?: string
          is_active?: boolean
          max_participants?: number
          meeting_code?: string | null
          name: string
          topic?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          ended_at?: string | null
          id?: string
          is_active?: boolean
          max_participants?: number
          meeting_code?: string | null
          name?: string
          topic?: string | null
        }
        Relationships: []
      }
      course_certificates: {
        Row: {
          certificate_number: string
          course_id: number
          course_title: string
          grade: string
          id: string
          issued_at: string
          percentage: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_number?: string
          course_id: number
          course_title: string
          grade: string
          id?: string
          issued_at?: string
          percentage: number
          user_id: string
        }
        Update: {
          certificate_number?: string
          course_id?: number
          course_title?: string
          grade?: string
          id?: string
          issued_at?: string
          percentage?: number
          user_id?: string
        }
        Relationships: []
      }
      course_enrollments: {
        Row: {
          completed_at: string | null
          completed_modules: NonNullable<Json>
          course_id: string
          enrolled_at: string
          id: string
          progress: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          completed_modules?: NonNullable<Json>
          course_id: string
          enrolled_at?: string
          id?: string
          progress?: number
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completed_modules?: NonNullable<Json>
          course_id?: string
          enrolled_at?: string
          id?: string
          progress?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_enrollments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      course_exam_results: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string
          course_id: number
          grade: string
          id: string
          passed: boolean
          percentage: number
          score: number
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed_at?: string
          course_id: number
          grade?: string
          id?: string
          passed?: boolean
          percentage?: number
          score?: number
          total_questions?: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string
          course_id?: number
          grade?: string
          id?: string
          passed?: boolean
          percentage?: number
          score?: number
          total_questions?: number
          user_id?: string
        }
        Relationships: []
      }
      course_notes: {
        Row: {
          course_id: number
          created_at: string
          id: string
          module_index: number
          note: string
          timestamp_seconds: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: number
          created_at?: string
          id?: string
          module_index: number
          note: string
          timestamp_seconds?: number | null
          user_id: string
        }
        Update: {
          course_id?: number
          created_at?: string
          id?: string
          module_index?: number
          note?: string
          timestamp_seconds?: number | null
          user_id?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          difficulty: string
          duration: string | null
          id: string
          image_emoji: string | null
          modules: NonNullable<Json>
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          difficulty?: string
          duration?: string | null
          id?: string
          image_emoji?: string | null
          modules?: NonNullable<Json>
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          difficulty?: string
          duration?: string | null
          id?: string
          image_emoji?: string | null
          modules?: NonNullable<Json>
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      direct_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          read: boolean
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          read?: boolean
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          read?: boolean
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      exam_proctoring_logs: {
        Row: {
          course_id: number
          created_at: string
          event_data: NonNullable<Json>
          event_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          course_id: number
          created_at?: string
          event_data?: NonNullable<Json>
          event_type?: string
          id?: string
          user_id: string
        }
        Update: {
          course_id?: number
          created_at?: string
          event_data?: NonNullable<Json>
          event_type?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      forum_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          parent_id: string | null
          post_id: string
          upvotes: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          parent_id?: string | null
          post_id: string
          upvotes?: number
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          parent_id?: string | null
          post_id?: string
          upvotes?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "forum_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_posts: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_pinned: boolean
          tags: string[] | null
          title: string
          updated_at: string
          upvotes: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          tags?: string[] | null
          title: string
          updated_at?: string
          upvotes?: number
          user_id: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          tags?: string[] | null
          title?: string
          updated_at?: string
          upvotes?: number
          user_id?: string
        }
        Relationships: []
      }
      forum_votes: {
        Row: {
          comment_id: string | null
          created_at: string
          id: string
          post_id: string | null
          user_id: string
          vote_type: number
        }
        ComputedFields: never
        Insert: {
          comment_id?: string | null
          created_at?: string
          id?: string
          post_id?: string | null
          user_id: string
          vote_type?: number
        }
        Update: {
          comment_id?: string | null
          created_at?: string
          id?: string
          post_id?: string | null
          user_id?: string
          vote_type?: number
        }
        Relationships: [
          {
            foreignKeyName: "forum_votes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "forum_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "forum_votes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      group_project_members: {
        Row: {
          id: string
          joined_at: string
          project_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          project_id: string
          role?: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          project_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "group_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      group_projects: {
        Row: {
          created_at: string
          description: string | null
          id: string
          max_members: number
          owner_id: string
          status: string
          tech_stack: string[] | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          max_members?: number
          owner_id: string
          status?: string
          tech_stack?: string[] | null
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          max_members?: number
          owner_id?: string
          status?: string
          tech_stack?: string[] | null
          title?: string
        }
        Relationships: []
      }
      internship_applications: {
        Row: {
          applied_at: string
          cover_letter: string | null
          id: string
          internship_id: string
          portfolio_url: string | null
          resume_url: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          applied_at?: string
          cover_letter?: string | null
          id?: string
          internship_id: string
          portfolio_url?: string | null
          resume_url?: string | null
          status?: string
          user_id: string
        }
        Update: {
          applied_at?: string
          cover_letter?: string | null
          id?: string
          internship_id?: string
          portfolio_url?: string | null
          resume_url?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "internship_applications_internship_id_fkey"
            columns: ["internship_id"]
            isOneToOne: false
            referencedRelation: "internships"
            referencedColumns: ["id"]
          },
        ]
      }
      internships: {
        Row: {
          apply_url: string | null
          company: string
          created_at: string
          description: string | null
          duration: string | null
          id: string
          location: string | null
          logo_emoji: string | null
          posted_by: string | null
          skills_required: string[] | null
          title: string
        }
        ComputedFields: never
        Insert: {
          apply_url?: string | null
          company: string
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          location?: string | null
          logo_emoji?: string | null
          posted_by?: string | null
          skills_required?: string[] | null
          title: string
        }
        Update: {
          apply_url?: string | null
          company?: string
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          location?: string | null
          logo_emoji?: string | null
          posted_by?: string | null
          skills_required?: string[] | null
          title?: string
        }
        Relationships: []
      }
      interview_schedules: {
        Row: {
          application_id: string
          candidate_id: string
          created_at: string
          duration_min: number
          id: string
          internship_id: string
          meeting_link: string | null
          notes: string | null
          recruiter_id: string
          scheduled_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          candidate_id: string
          created_at?: string
          duration_min?: number
          id?: string
          internship_id: string
          meeting_link?: string | null
          notes?: string | null
          recruiter_id: string
          scheduled_at: string
          status?: string
        }
        Update: {
          application_id?: string
          candidate_id?: string
          created_at?: string
          duration_min?: number
          id?: string
          internship_id?: string
          meeting_link?: string | null
          notes?: string | null
          recruiter_id?: string
          scheduled_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "interview_schedules_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "internship_applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interview_schedules_internship_id_fkey"
            columns: ["internship_id"]
            isOneToOne: false
            referencedRelation: "internships"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_paths: {
        Row: {
          course_ids: string[] | null
          created_at: string
          description: string | null
          difficulty: string
          estimated_hours: number | null
          icon_emoji: string | null
          id: string
          tags: string[] | null
          title: string
        }
        ComputedFields: never
        Insert: {
          course_ids?: string[] | null
          created_at?: string
          description?: string | null
          difficulty?: string
          estimated_hours?: number | null
          icon_emoji?: string | null
          id?: string
          tags?: string[] | null
          title: string
        }
        Update: {
          course_ids?: string[] | null
          created_at?: string
          description?: string | null
          difficulty?: string
          estimated_hours?: number | null
          icon_emoji?: string | null
          id?: string
          tags?: string[] | null
          title?: string
        }
        Relationships: []
      }
      mentor_bookings: {
        Row: {
          created_at: string
          duration_min: number
          id: string
          mentor_id: string
          notes: string | null
          scheduled_at: string
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_min?: number
          id?: string
          mentor_id: string
          notes?: string | null
          scheduled_at: string
          status?: string
          student_id: string
        }
        Update: {
          created_at?: string
          duration_min?: number
          id?: string
          mentor_id?: string
          notes?: string | null
          scheduled_at?: string
          status?: string
          student_id?: string
        }
        Relationships: []
      }
      mentor_payments: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          id: string
          mentor_id: string
          notes: string | null
          paid_at: string | null
          payment_method: string | null
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          booking_id: string
          created_at?: string
          id?: string
          mentor_id: string
          notes?: string | null
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          student_id: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          id?: string
          mentor_id?: string
          notes?: string | null
          paid_at?: string | null
          payment_method?: string | null
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "mentor_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_profiles: {
        Row: {
          approval_status: string
          availability_slots: string[] | null
          available: boolean | null
          bio: string | null
          company: string | null
          created_at: string
          hourly_rate: number | null
          id: string
          rating: number | null
          skills: string[] | null
          title: string
          total_earnings: number | null
          total_sessions: number | null
          user_id: string
          weekly_pattern: string | null
        }
        ComputedFields: never
        Insert: {
          approval_status?: string
          availability_slots?: string[] | null
          available?: boolean | null
          bio?: string | null
          company?: string | null
          created_at?: string
          hourly_rate?: number | null
          id?: string
          rating?: number | null
          skills?: string[] | null
          title: string
          total_earnings?: number | null
          total_sessions?: number | null
          user_id: string
          weekly_pattern?: string | null
        }
        Update: {
          approval_status?: string
          availability_slots?: string[] | null
          available?: boolean | null
          bio?: string | null
          company?: string | null
          created_at?: string
          hourly_rate?: number | null
          id?: string
          rating?: number | null
          skills?: string[] | null
          title?: string
          total_earnings?: number | null
          total_sessions?: number | null
          user_id?: string
          weekly_pattern?: string | null
        }
        Relationships: []
      }
      mentor_reviews: {
        Row: {
          booking_id: string
          created_at: string
          id: string
          mentor_id: string
          rating: number
          review: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          booking_id: string
          created_at?: string
          id?: string
          mentor_id: string
          rating: number
          review?: string | null
          student_id: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          id?: string
          mentor_id?: string
          rating?: number
          review?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "mentor_bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_reviews_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_reviews_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "public_mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mock_interview_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          interview_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          interview_id: string
          role: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          interview_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "mock_interview_messages_interview_id_fkey"
            columns: ["interview_id"]
            isOneToOne: false
            referencedRelation: "mock_interviews"
            referencedColumns: ["id"]
          },
        ]
      }
      mock_interviews: {
        Row: {
          completed_at: string | null
          difficulty: string
          feedback: string | null
          id: string
          score: number | null
          started_at: string
          status: string
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          difficulty?: string
          feedback?: string | null
          id?: string
          score?: number | null
          started_at?: string
          status?: string
          topic?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          difficulty?: string
          feedback?: string | null
          id?: string
          score?: number | null
          started_at?: string
          status?: string
          topic?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          icon_emoji: string | null
          id: string
          link: string | null
          message: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon_emoji?: string | null
          id?: string
          link?: string | null
          message?: string | null
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          icon_emoji?: string | null
          id?: string
          link?: string | null
          message?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      platform_subscriptions: {
        Row: {
          amount: number
          created_at: string
          expires_at: string | null
          id: string
          notes: string | null
          paid_at: string | null
          payment_method: string | null
          plan_name: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          payment_method?: string | null
          plan_name?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          payment_method?: string | null
          plan_name?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      portfolio_projects: {
        Row: {
          created_at: string
          description: string | null
          github_url: string | null
          id: string
          image_url: string | null
          live_url: string | null
          tech_stack: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          github_url?: string | null
          id?: string
          image_url?: string | null
          live_url?: string | null
          tech_stack?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          github_url?: string | null
          id?: string
          image_url?: string | null
          live_url?: string | null
          tech_stack?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      problem_solves: {
        Row: {
          difficulty: string
          id: string
          problem_ref: string
          solved_at: string
          user_id: string
          xp_awarded: number
        }
        ComputedFields: never
        Insert: {
          difficulty?: string
          id?: string
          problem_ref: string
          solved_at?: string
          user_id: string
          xp_awarded?: number
        }
        Update: {
          difficulty?: string
          id?: string
          problem_ref?: string
          solved_at?: string
          user_id?: string
          xp_awarded?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_name: string
          email: string | null
          github_url: string | null
          id: string
          last_active_date: string | null
          linkedin_url: string | null
          phone: string | null
          portfolio_url: string | null
          skills: string[] | null
          streak: number
          updated_at: string
          user_id: string
          xp: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string
          email?: string | null
          github_url?: string | null
          id?: string
          last_active_date?: string | null
          linkedin_url?: string | null
          phone?: string | null
          portfolio_url?: string | null
          skills?: string[] | null
          streak?: number
          updated_at?: string
          user_id: string
          xp?: number
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_name?: string
          email?: string | null
          github_url?: string | null
          id?: string
          last_active_date?: string | null
          linkedin_url?: string | null
          phone?: string | null
          portfolio_url?: string | null
          skills?: string[] | null
          streak?: number
          updated_at?: string
          user_id?: string
          xp?: number
        }
        Relationships: []
      }
      project_files: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          folder_path: string
          id: string
          mime_type: string | null
          project_id: string
          updated_at: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number
          folder_path?: string
          id?: string
          mime_type?: string | null
          project_id: string
          updated_at?: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          folder_path?: string
          id?: string
          mime_type?: string | null
          project_id?: string
          updated_at?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "group_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      room_messages: {
        Row: {
          content: string
          created_at: string
          display_name: string
          id: string
          room_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          display_name?: string
          id?: string
          room_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          display_name?: string
          id?: string
          room_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "collaboration_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      room_participants: {
        Row: {
          display_name: string
          id: string
          is_audio_on: boolean
          is_screen_sharing: boolean
          is_video_on: boolean
          joined_at: string
          last_seen_at: string
          left_at: string | null
          room_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          display_name?: string
          id?: string
          is_audio_on?: boolean
          is_screen_sharing?: boolean
          is_video_on?: boolean
          joined_at?: string
          last_seen_at?: string
          left_at?: string | null
          room_id: string
          user_id: string
        }
        Update: {
          display_name?: string
          id?: string
          is_audio_on?: boolean
          is_screen_sharing?: boolean
          is_video_on?: boolean
          joined_at?: string
          last_seen_at?: string
          left_at?: string | null
          room_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_participants_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "collaboration_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      seasonal_challenges: {
        Row: {
          badge_id: string | null
          challenge_type: string
          created_at: string
          description: string | null
          ends_at: string
          icon_emoji: string | null
          id: string
          starts_at: string
          target_value: number
          title: string
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          badge_id?: string | null
          challenge_type?: string
          created_at?: string
          description?: string | null
          ends_at: string
          icon_emoji?: string | null
          id?: string
          starts_at: string
          target_value?: number
          title: string
          xp_reward?: number | null
        }
        Update: {
          badge_id?: string | null
          challenge_type?: string
          created_at?: string
          description?: string | null
          ends_at?: string
          icon_emoji?: string | null
          id?: string
          starts_at?: string
          target_value?: number
          title?: string
          xp_reward?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "seasonal_challenges_badge_id_fkey"
            columns: ["badge_id"]
            isOneToOne: false
            referencedRelation: "badges"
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
      user_learning_paths: {
        Row: {
          completed_at: string | null
          current_course_index: number
          id: string
          path_id: string
          progress: number
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          current_course_index?: number
          id?: string
          path_id: string
          progress?: number
          started_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          current_course_index?: number
          id?: string
          path_id?: string
          progress?: number
          started_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_learning_paths_path_id_fkey"
            columns: ["path_id"]
            isOneToOne: false
            referencedRelation: "learning_paths"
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
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      coding_problems_public: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          difficulty: string | null
          id: string | null
          starter_code: string | null
          test_cases: Json | null
          title: string | null
          xp_reward: number | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          id?: string | null
          starter_code?: string | null
          test_cases?: Json | null
          title?: string | null
          xp_reward?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          id?: string | null
          starter_code?: string | null
          test_cases?: Json | null
          title?: string | null
          xp_reward?: number | null
        }
        Relationships: []
      }
      public_mentor_profiles: {
        Row: {
          availability_slots: string[] | null
          available: boolean | null
          bio: string | null
          company: string | null
          created_at: string | null
          hourly_rate: number | null
          id: string | null
          rating: number | null
          skills: string[] | null
          title: string | null
          total_sessions: number | null
          user_id: string | null
          weekly_pattern: string | null
        }
        ComputedFields: never
        Insert: {
          availability_slots?: string[] | null
          available?: boolean | null
          bio?: string | null
          company?: string | null
          created_at?: string | null
          hourly_rate?: number | null
          id?: string | null
          rating?: number | null
          skills?: string[] | null
          title?: string | null
          total_sessions?: number | null
          user_id?: string | null
          weekly_pattern?: string | null
        }
        Update: {
          availability_slots?: string[] | null
          available?: boolean | null
          bio?: string | null
          company?: string | null
          created_at?: string | null
          hourly_rate?: number | null
          id?: string | null
          rating?: number | null
          skills?: string[] | null
          title?: string | null
          total_sessions?: number | null
          user_id?: string | null
          weekly_pattern?: string | null
        }
        Relationships: []
      }
      public_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          display_name: string | null
          github_url: string | null
          last_active_date: string | null
          linkedin_url: string | null
          portfolio_url: string | null
          skills: string[] | null
          streak: number | null
          user_id: string | null
          xp: number | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          github_url?: string | null
          last_active_date?: string | null
          linkedin_url?: string | null
          portfolio_url?: string | null
          skills?: string[] | null
          streak?: number | null
          user_id?: string | null
          xp?: number | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          github_url?: string | null
          last_active_date?: string | null
          linkedin_url?: string | null
          portfolio_url?: string | null
          skills?: string[] | null
          streak?: number | null
          user_id?: string | null
          xp?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      admin_platform_analytics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_review_mentor: {
        Args: { _approve: boolean; _user_id: string }
        Returns: boolean
      }
      award_badge: {
        Args: { p_badge_id: string; p_user_id: string }
        Returns: undefined
      }
      award_problem_xp: {
        Args: {
          _difficulty: string
          _minutes_spent?: number
          _problem_ref: string
        }
        Returns: Json
      }
      can_join_room: { Args: { _room_id: string }; Returns: boolean }
      check_ai_rate_limit: {
        Args: {
          _endpoint: string
          _max_requests?: number
          _user_id: string
          _window_minutes?: number
        }
        Returns: boolean
      }
      complete_course_module: {
        Args: { p_course_id: string; p_module_index: number }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_room_participant: {
        Args: { _room_id: string; _user_id: string }
        Returns: boolean
      }
      issue_certificate: { Args: { p_course_id: number }; Returns: string }
      record_activity: {
        Args: { _minutes_spent?: number; _user_id: string; _xp_amount: number }
        Returns: Json
      }
      register_as_mentor: { Args: { _user_id: string }; Returns: boolean }
      restore_streak: { Args: { _user_id: string }; Returns: Json }
      room_participant_count: { Args: { _room_id: string }; Returns: number }
      user_can_access_group_project: {
        Args: { _project_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "student" | "mentor" | "recruiter" | "admin"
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
      app_role: ["student", "mentor", "recruiter", "admin"],
    },
  },
} as const
