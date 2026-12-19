import type React from "react";
import type { SpaPayload } from "@/types/spa";

// Auth
import {
  StudentLoginPage,
  TeacherLoginPage,
  ParentLoginPage,
  AdminLoginPage,
  VerifyOtpPage,
  ForgotPasswordPage,
  SetPasswordPage,
} from "./auth/AuthPages";

// Student
import { DashboardPage } from "./student/StudentDashboard";
import { HomeworkPage, HomeworkDetailPage } from "./student/HomeworkPages";
import { ProjectsPage } from "./student/ProjectsPage";
import { ResourcesPage } from "./student/ResourcesPage";
import { ExamListPage } from "./student/ExamListPage";
import { ExamTakePage } from "./student/ExamTakePage";
import { TimetablePage } from "./student/TimetablePage";
import { StudentAttendancePage } from "./student/StudentAttendancePage";
import { ProgressPage } from "./student/ProgressPage";
import { LeaderboardPage } from "./student/LeaderboardPage";
import { NotificationsPage } from "./student/NotificationsPage";
import { CommunityPage } from "./student/CommunityPage";
import { ProfilePage } from "./student/ProfilePage";
import { HelpdeskPage, HelpdeskDetailPage } from "./student/HelpdeskPages";
import { AiTutorPage } from "./student/AiTutorPage";
import { AiTutorSoonPage } from "./student/AiTutorSoonPage";

// Teacher
import { TeacherProfilePage } from "./teacher/TeacherProfilePage";
import { TeacherAttendancePage } from "./teacher/TeacherAttendancePage";
import { TeacherHelpdeskPage, TeacherHelpdeskDetailPage } from "./teacher/TeacherHelpdeskPages";
import { TeacherPtmPage } from "./teacher/TeacherPtmPage";

// Parent
import { ParentDashboardPage } from "./parent/ParentDashboardPage";
import { ParentBillsPage } from "./parent/ParentBillsPage";
import { ParentHelpdeskPage, ParentHelpdeskDetailPage } from "./parent/ParentHelpdeskPages";

// Admin
import { AdminDashboardPage } from "./admin/AdminDashboardPage";
import { AdminAnalyticsPage } from "./admin/AdminAnalyticsPage";
import { AdminStudentsPage, AdminStudentDetailPage } from "./admin/AdminStudentsPages";
import { AdminTeachersPage } from "./admin/AdminTeachersPage";
import { AdminParentsPage, AdminParentDetailPage } from "./admin/AdminParentsPages";
import { AdminAdminsPage } from "./admin/AdminAdminsPage";
import { AdminClassesPage } from "./admin/AdminClassesPage";
import { AdminPeriodsPage } from "./admin/AdminPeriodsPage";
import { AdminTimetablePage } from "./admin/AdminTimetablePage";
import { AdminTeacherTimetablePage } from "./admin/AdminTeacherTimetablePage";
import { AdminTeacherAttendancePage } from "./admin/AdminTeacherAttendancePage";
import { AdminAttendanceReportPage } from "./admin/AdminAttendanceReportPage";
import { AdminBillsPage } from "./admin/AdminBillsPage";
import { AdminNotificationsPage } from "./admin/AdminNotificationsPage";
import { AdminTicketsPage, AdminTicketDetailPage } from "./admin/AdminTicketsPages";
import { AdminActivityPage } from "./admin/AdminActivityPage";
import { AdminSystemPage } from "./admin/AdminSystemPage";
import { AdminProfilePage } from "./admin/AdminProfilePage";
import { AdminChangePasswordPage } from "./admin/AdminChangePasswordPage";
import { AdminDeniedPage } from "./admin/AdminDeniedPage";

export type SpaPageComponent = React.ComponentType<{ payload: SpaPayload }>;

export const PAGE_REGISTRY: Record<string, SpaPageComponent> = {
  // Auth
  "login.html": StudentLoginPage,
  "teacher_login.html": TeacherLoginPage,
  "parent_login.html": ParentLoginPage,
  "admin_login.html": AdminLoginPage,
  "verify_otp.html": VerifyOtpPage,
  "forgot_password.html": ForgotPasswordPage,
  "set_password.html": SetPasswordPage,

  // Student
  "dashboard.html": DashboardPage,
  "homework.html": HomeworkPage,
  "homework_detail.html": HomeworkDetailPage,
  "projects.html": ProjectsPage,
  "resources.html": ResourcesPage,
  "exam_list.html": ExamListPage,
  "exam_take.html": ExamTakePage,
  "timetable.html": TimetablePage,
  "student_attendance.html": StudentAttendancePage,
  "progress.html": ProgressPage,
  "leaderboard.html": LeaderboardPage,
  "notifications.html": NotificationsPage,
  "community.html": CommunityPage,
  "profile.html": ProfilePage,
  "helpdesk.html": HelpdeskPage,
  "helpdesk_detail.html": HelpdeskDetailPage,
  "aitutor.html": AiTutorPage,
  "aitutor_soon.html": AiTutorSoonPage,

  // Teacher
  "teacher_profile.html": TeacherProfilePage,
  "teacher_attendance.html": TeacherAttendancePage,
  "teacher_helpdesk.html": TeacherHelpdeskPage,
  "teacher_helpdesk_detail.html": TeacherHelpdeskDetailPage,
  "teacher_ptm.html": TeacherPtmPage,

  // Parent
  "parent_dashboard.html": ParentDashboardPage,
  "parent_bills.html": ParentBillsPage,
  "parent_helpdesk.html": ParentHelpdeskPage,
  "parent_helpdesk_detail.html": ParentHelpdeskDetailPage,

  // Admin
  "admin_dashboard.html": AdminDashboardPage,
  "admin_analytics.html": AdminAnalyticsPage,
  "admin_students.html": AdminStudentsPage,
  "admin_student_detail.html": AdminStudentDetailPage,
  "admin_teachers.html": AdminTeachersPage,
  "admin_parents.html": AdminParentsPage,
  "admin_parent_detail.html": AdminParentDetailPage,
  "admin_admins.html": AdminAdminsPage,
  "admin_classes.html": AdminClassesPage,
  "admin_periods.html": AdminPeriodsPage,
  "admin_timetable.html": AdminTimetablePage,
  "admin_teacher_timetable.html": AdminTeacherTimetablePage,
  "admin_teacher_attendance.html": AdminTeacherAttendancePage,
  "admin_attendance_report.html": AdminAttendanceReportPage,
  "admin_bills.html": AdminBillsPage,
  "admin_notifications.html": AdminNotificationsPage,
  "admin_tickets.html": AdminTicketsPage,
  "admin_ticket_detail.html": AdminTicketDetailPage,
  "admin_activity.html": AdminActivityPage,
  "admin_system.html": AdminSystemPage,
  "admin_profile.html": AdminProfilePage,
  "admin_change_password.html": AdminChangePasswordPage,
  "admin_denied.html": AdminDeniedPage,
};
