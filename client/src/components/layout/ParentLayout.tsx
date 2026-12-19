import React from "react";
import { Brand } from "@/components/Brand";
import { Icon } from "@/components/Icon";
import { AccountMenu } from "@/components/AccountMenu";
import { useTheme } from "@/context/ThemeContext";
import { useBodyClass, usePageTitle, useStylesheets } from "@/hooks/usePortalHead";

interface ParentLayoutProps {
  title: string;
  page: string;
  context: Record<string, any>;
  assetV?: string;
  children: React.ReactNode;
}

export function ParentLayout({
  title,
  page,
  context,
  assetV = "3.20.1",
  children,
}: ParentLayoutProps) {
  const { toggleTheme, mobileNavOpen, setMobileNavOpen, toggleSidebarMini, sidebarMini } = useTheme();
  const parent = context.parent || {};
  const childrenList: any[] = context.children || [];
  const sel = context.sel || null;

  usePageTitle(`${title ? `${title} · ` : ""}Parent Portal · TarvyX`);
  useBodyClass("parent-portal");
  useStylesheets([
    `/static/css/tokens.css?v=${assetV}`,
    `/static/css/app.css?v=${assetV}`,
    `/static/css/tt-status.css?v=${assetV}`,
    `/static/css/theme.css?v=${assetV}`,
  ]);

  return (
    <div className="shell parent-shell">
      {mobileNavOpen && <div className="sb-scrim" onClick={() => setMobileNavOpen(false)} aria-hidden="true" />}
      <aside className={`sidebar${mobileNavOpen ? " open" : ""}`} id="sidebar" aria-label="Parent navigation">
        <div className="sb-logo-row has-brand">
          <a className="sb-brand-wrap" href="/parent/dashboard" aria-label="Parent Portal home">
            <Brand size="sm" />
            <span className="sb-portal">Parent Portal</span>
          </a>
          <button className="sb-close" type="button" onClick={() => setMobileNavOpen(false)} aria-label="Close menu">
            <Icon name="x" size={18} />
          </button>
        </div>
        <nav className="sb-nav">
          <div className="nav-label">My children</div>
          {childrenList.length > 0 ? (
            childrenList.map((c) => (
              <a
                key={c.id}
                href={`/parent/dashboard?student_id=${c.id}`}
                className={`nav-child${sel && sel.id === c.id ? " on" : ""}`}
              >
                <span className="sb-avatar" style={{ width: 32, height: 32 }}>
                  {(c.full_name || "?").slice(0, 1).toUpperCase()}
                </span>
                <span style={{ minWidth: 0 }}>
                  <span className="nc-name" style={{ display: "block" }}>{c.full_name || `Unnamed #${c.id}`}</span>
                  <span className="nc-sub">{c.grade || "No grade set"}</span>
                </span>
              </a>
            ))
          ) : (
            <p className="nav-empty">No children linked yet. Please contact the school admin.</p>
          )}

          <div className="nav-label">Menu</div>
          <a href={`/parent/dashboard${sel ? `?student_id=${sel.id}` : ""}`} className={`nav-a${page === "dashboard" ? " on" : ""}`}>
            <Icon name="progress-report" /><span className="nav-tip">Progress Report</span>
          </a>
          <a href="/parent/bills" className={`nav-a${page === "bills" ? " on" : ""}`}>
            <Icon name="parent-bills" /><span className="nav-tip">Fees &amp; Bills</span>
          </a>
          <a href="/parent/helpdesk" className={`nav-a${page === "helpdesk" ? " on" : ""}`}>
            <Icon name="help-desk" /><span className="nav-tip">Help Desk</span>
          </a>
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
            <button className="icon-btn" type="button" id="themeToggle" onClick={toggleTheme} aria-label="Switch light or dark mode" title="Light / dark mode">
              <Icon name="moon" size={18} className="theme-ic-moon" />
              <Icon name="sun" size={18} className="theme-ic-sun" />
            </button>
            <AccountMenu
              id="acct-top"
              name={parent.full_name || "Parent"}
              role="Parent / Guardian"
              email={parent.email}
              items={[
                { href: "/parent/dashboard", label: "Progress report", icon: "trending-up" },
                { href: "/parent/bills", label: "Fees & bills", icon: "parent-bills" },
                { href: "/parent/helpdesk", label: "Help Desk", icon: "help-desk" },
              ]}
              logoutHref="/parent/logout"
              place="top"
            />
          </div>
        </header>
        <div className="page fade-in">{children}</div>
      </main>
    </div>
  );
}
