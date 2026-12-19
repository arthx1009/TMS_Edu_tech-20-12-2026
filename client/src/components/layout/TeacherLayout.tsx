import React from "react";
import { Brand } from "@/components/Brand";
import { Icon } from "@/components/Icon";
import { AccountMenu } from "@/components/AccountMenu";
import { useTheme } from "@/context/ThemeContext";
import { usePageTitle, useStylesheets } from "@/hooks/usePortalHead";

interface TeacherLayoutProps {
  title: string;
  active: string;
  teacher?: Record<string, any>;
  assetV?: string;
  children: React.ReactNode;
  headerRight?: React.ReactNode;
}

const GROUPS: Array<{ title: string; items: Array<[string, string, string, string]> }> = [
  {
    title: "Main",
    items: [
      ["overview", "Overview", "dashboard", "/teacher/studio"],
      ["classes", "Classes", "book-open", "/teacher/studio/classes"],
      ["students", "Students", "students-group", "/teacher/studio/students"],
    ],
  },
  {
    title: "Teaching",
    items: [
      ["homework", "Homework & projects", "homework", "/teacher/studio/assignments"],
      ["exams", "Exams", "exams", "/teacher/studio/exams"],
      ["attendance", "Attendance", "attendance", "/teacher/studio/attendance"],
      ["schedule", "Timetable", "calendar-days", "/teacher/studio/schedule"],
      ["boards", "TarvyxBoard", "presentation", "/teacher/studio/boards"],
    ],
  },
  {
    title: "Insights",
    items: [
      ["analytics", "Analytics", "analytics", "/teacher/ptm?tab=analytics"],
      ["scorecard", "Scorecard", "scorecard", "/teacher/ptm?tab=scorecard"],
    ],
  },
  {
    title: "Support",
    items: [
      ["resources", "Resources", "resources", "/teacher/ptm?tab=resources"],
      ["helpdesk", "Help Desk", "helpdesk", "/teacher/helpdesk"],
    ],
  },
];

export function TeacherLayout({
  title,
  active,
  teacher = {},
  assetV = "3.20.1",
  children,
  headerRight,
}: TeacherLayoutProps) {
  const { toggleTheme, mobileNavOpen, setMobileNavOpen, toggleSidebarMini, sidebarMini } = useTheme();
  usePageTitle(`${title ? `${title} · ` : ""}Teacher Portal · TarvyX`);
  useStylesheets([
    `/static/css/tokens.css?v=${assetV}`,
    `/static/css/app.css?v=${assetV}`,
    `/static/css/teacher-icons.css?v=${assetV}`,
    `/static/css/tt-status.css?v=${assetV}`,
    `/static/css/theme.css?v=${assetV}`,
  ]);

  return (
    <div className="shell">
      {mobileNavOpen && <div className="sb-scrim" onClick={() => setMobileNavOpen(false)} aria-hidden="true" />}
      <aside className={`sidebar${mobileNavOpen ? " open" : ""}`} id="sidebar" aria-label="Teacher navigation">
        <div className="sb-logo-row has-brand">
          <a className="sb-brand-wrap" href="/teacher/studio" aria-label="Teacher Portal home">
            <Brand size="sm" />
            <span className="sb-portal">Teacher Portal</span>
          </a>
          <button className="sb-close" type="button" onClick={() => setMobileNavOpen(false)} aria-label="Close menu">
            <Icon name="x" size={18} />
          </button>
        </div>
        <nav className="sb-nav">
          {GROUPS.map((g) => (
            <React.Fragment key={g.title}>
              <div className="nav-label">{g.title}</div>
              {g.items.map(([key, label, ic, href]) => (
                <a
                  key={key}
                  className={`nav-item${active === key ? " active" : ""}`}
                  data-key={key}
                  href={href}
                  aria-current={active === key ? "page" : undefined}
                >
                  <Icon name={ic} />
                  <span>{label}</span>
                </a>
              ))}
            </React.Fragment>
          ))}
        </nav>
        <button
          type="button"
          className="sb-collapse-btn"
          onClick={toggleSidebarMini}
          title={sidebarMini ? "Expand menu" : "Collapse menu"}
          aria-label={sidebarMini ? "Expand menu" : "Collapse menu"}
        >
          <Icon name={sidebarMini ? "chevron-right" : "chevron-left"} size={16} />
        </button>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="tb-left">
            <button className="icon-btn mob-btn" id="mob-btn" type="button" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
              <Icon name="menu" size={20} />
            </button>
            <div className="topbar-title">{title}</div>
          </div>
          <div className="tb-right">
            {headerRight}
            <button className="icon-btn" type="button" id="themeToggle" onClick={toggleTheme} aria-label="Switch light or dark mode" title="Light / dark mode">
              <Icon name="moon" size={18} className="theme-ic-moon" />
              <Icon name="sun" size={18} className="theme-ic-sun" />
            </button>
            <AccountMenu
              id="acct-top"
              name={teacher.full_name || "Teacher"}
              role={teacher.subject ? `${teacher.subject} Teacher` : "Teacher"}
              email={teacher.email}
              items={[
                { href: "/teacher/profile", label: "My profile", icon: "user-round" },
                { href: "/teacher/studio/settings", label: "Settings", icon: "settings" },
                { href: "/teacher/helpdesk", label: "Help Desk", icon: "helpdesk" },
              ]}
              logoutHref="/teacher/logout"
              place="top"
            />
          </div>
        </header>
        <div className="page fade-in">{children}</div>
      </main>
    </div>
  );
}
