import React from "react";
import { ParentLayout } from "@/components/layout/ParentLayout";
import { Icon } from "@/components/Icon";
import { WeekTimetable } from "@/components/WeekTimetable";
import { useSpa } from "@/context/SpaContext";
import type { SpaPayload } from "@/types/spa";

function fmtINR(n: any): string {
  const num = Number(n || 0);
  return num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function ParentDashboardPage({ payload }: { payload: SpaPayload }) {
  const c = payload.context;
  const { navigateTo } = useSpa();
  const sel = c.sel || null;
  const children: any[] = c.children || [];
  const selClasses: any[] = c.sel_classes || [];
  const attSummary = c.att_summary || { present: 0, avg_rating: "—" };
  const attTotal = Number(c.att_total || 0);
  const bills = c.bills || { pending: 0, pending_count: 0, paid: 0, paid_count: 0 };
  const hw: any[] = c.hw || [];
  const proj: any[] = c.proj || [];
  const attRecent: any[] = c.att_recent || [];
  const badges: any[] = c.badges || [];
  const notices: any[] = c.notices || [];
  const doubts: any[] = c.doubts || [];

  return (
    <ParentLayout title={sel ? "Progress Report" : "Parent Dashboard"} page="dashboard" context={c} assetV={payload.globals.asset_v}>
      {!sel ? (
        <div className="card" style={{ textAlign: "center", padding: 50, color: "var(--gray3)" }}>
          <div style={{ marginBottom: 10 }}><Icon name="user-round" size={48} /></div>
          <h3 style={{ color: "var(--white)", marginBottom: 6 }}>No children assigned yet</h3>
          <p>Ask your Admin to link your account to your child&apos;s student profile.</p>
        </div>
      ) : (
        <>
          {children.length > 1 && (
            <form method="get" action="/parent/dashboard" className="card" style={{ marginBottom: 14, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", padding: "12px 16px" }}>
              <label htmlFor="childSel" style={{ fontSize: ".82rem", color: "var(--gray2)", fontWeight: 600 }}>
                <Icon name="user-round" size={16} /> Select child:
              </label>
              <select
                className="inp"
                id="childSel"
                style={{ width: "auto", minWidth: 200 }}
                name="student_id"
                value={sel.id}
                onChange={(e) => void navigateTo(`/parent/dashboard?student_id=${e.target.value}`)}
              >
                {children.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.full_name || `Unnamed #${ch.id}`}{ch.grade ? ` · ${ch.grade}` : ""}
                  </option>
                ))}
              </select>
              <span style={{ fontSize: ".74rem", color: "var(--gray3)" }}>{children.length} children linked to your account</span>
            </form>
          )}

          <div className="hero-banner" style={{ display: "flex", alignItems: "center", gap: 20, padding: "24px 28px", marginBottom: 20 }}>
            <div className="hero-copy" style={{ flex: 1 }}>
              <div className="hero-greet"><Icon name="user-round" size={22} /> {sel.full_name || "Your child"}&apos;s Progress Report</div>
              <div className="hero-sub">
                {sel.grade || "—"}{selClasses.length > 0 ? ` · ${selClasses.map((cl) => cl.name).join(", ")}` : ""}
              </div>
            </div>
            <Icon name="graduation" size={48} />
          </div>

          <div className="stat-row">
            <div className="stat-card sc1"><span className="stat-ico"><Icon name="homework-done" size={28} /></span><div className="stat-val">{c.hw_done ?? 0}/{c.hw_total ?? 0}</div><div className="stat-lbl">Homework Done</div></div>
            <div className="stat-card sc4"><span className="stat-ico"><Icon name="projects-done" size={28} /></span><div className="stat-val">{c.proj_done ?? 0}/{c.proj_total ?? 0}</div><div className="stat-lbl">Projects Done</div></div>
            <div className="stat-card sc2"><span className="stat-ico"><Icon name="days-present" size={28} /></span><div className="stat-val">{attSummary.present}/{attTotal}</div><div className="stat-lbl">Days Present</div></div>
            <div className="stat-card sc3"><span className="stat-ico"><Icon name="achievement" size={28} /></span><div className="stat-val">{attTotal ? attSummary.avg_rating : "—"}</div><div className="stat-lbl">Avg. Behavior</div></div>
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-head"><div className="card-head-left"><Icon name="weekly-timetable" size={18} /> {sel.full_name || "Your child"}&apos;s Weekly Timetable</div></div>
            <WeekTimetable week={c.week} days={c.days} todayName={c.today_name} showJoin={false} />
          </div>

          <div className="g2" style={{ marginBottom: 16, alignItems: "start" }}>
            <div className="card">
              <div className="card-head"><div className="card-head-left"><Icon name="classes-teachers" size={18} /> Classes &amp; Teachers</div></div>
              {selClasses.length > 0 ? selClasses.map((cl, i) => (
                <div key={i} style={{ padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--white)" }}>
                    {cl.name} <span style={{ fontWeight: 400, color: "var(--gray3)", fontSize: ".74rem" }}>· {cl.subject}</span>
                  </div>
                  <div style={{ fontSize: ".74rem", color: "var(--gray3)" }}>
                    <Icon name="user-round" size={13} /> {cl.teachers || "Teacher not assigned yet"}
                  </div>
                </div>
              )) : <p style={{ color: "var(--gray3)", fontSize: ".84rem", textAlign: "center", padding: 14 }}>Not enrolled in a class yet.</p>}
            </div>

            <div className="card">
              <div className="card-head">
                <div className="card-head-left"><Icon name="parent-bills" size={18} /> Parent Bills</div>
                <a href={`/parent/bills?student_id=${sel.id}`} className="tag tag-purple" style={{ textDecoration: "none" }}>View bills</a>
              </div>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--white)" }}>₹{fmtINR(bills.pending)}</div>
                  <div style={{ fontSize: ".74rem", color: "var(--gray3)" }}>Due ({bills.pending_count} bill(s))</div>
                </div>
                <div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--white)" }}>₹{fmtINR(bills.paid)}</div>
                  <div style={{ fontSize: ".74rem", color: "var(--gray3)" }}>Paid ({bills.paid_count})</div>
                </div>
              </div>
            </div>
          </div>

          <div className="g2" style={{ marginBottom: 16, alignItems: "start" }}>
            <div className="card">
              <div className="card-head"><div className="card-head-left"><Icon name="homework-status" size={18} /> Homework Status</div></div>
              {hw.length > 0 ? hw.map((h, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--white)" }}>{h.title}</div>
                    <div style={{ fontSize: ".72rem", color: "var(--gray3)" }}>{h.subject} · Due {h.due_date}</div>
                  </div>
                  <span className={`tag ${h.status === "submitted" ? "tag-green" : h.status === "in-progress" ? "tag-yellow" : "tag-purple"}`}>{h.status}</span>
                </div>
              )) : <p style={{ color: "var(--gray3)", fontSize: ".84rem", textAlign: "center", padding: 14 }}>No homework assigned yet.</p>}
            </div>

            <div className="card">
              <div className="card-head"><div className="card-head-left"><Icon name="projects-done" size={18} /> Projects</div></div>
              {proj.length > 0 ? proj.map((p, i) => (
                <div key={i} style={{ padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: ".86rem", fontWeight: 600, color: "var(--white)" }}>{p.title}</div>
                      <div style={{ fontSize: ".72rem", color: "var(--gray3)" }}>{p.subject} · {p.progress}%</div>
                    </div>
                    <span className={`tag ${p.status === "graded" ? "tag-green" : p.status === "submitted" ? "tag-yellow" : "tag-purple"}`}>{p.status}</span>
                  </div>
                  {p.feedback && (
                    <div style={{ fontSize: ".76rem", color: "var(--gray2)", marginTop: 5, background: "var(--bg3)", padding: "6px 9px", borderRadius: 8 }}>
                      <Icon name="help-desk" size={13} /> {p.feedback}
                      {p.stars ? <> · {"★".repeat(Number(p.stars))}</> : null}
                    </div>
                  )}
                </div>
              )) : <p style={{ color: "var(--gray3)", fontSize: ".84rem", textAlign: "center", padding: 14 }}>No projects yet.</p>}
            </div>
          </div>

          <div className="g2" style={{ marginBottom: 16, alignItems: "start" }}>
            <div className="card">
              <div className="card-head"><div className="card-head-left"><Icon name="recent-attendance" size={18} /> Recent Attendance</div></div>
              {attRecent.length > 0 ? attRecent.map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: ".78rem", color: "var(--gray3)", width: 88 }}>{a.att_date}</span>
                  <span style={{ fontSize: ".76rem", color: "var(--gray2)", minWidth: 80 }}>{a.class_name || ""}</span>
                  <span className={`tag ${a.status === "present" ? "tag-green" : a.status === "late" ? "tag-yellow" : "tag-coral"}`}>
                    {String(a.status || "").replace(/^\w/, (ch) => ch.toUpperCase())}
                  </span>
                  {a.behavior_rating ? <span style={{ color: "#fbbf24", fontSize: ".8rem" }}>{"★".repeat(Number(a.behavior_rating))}</span> : null}
                  {a.notes && <span style={{ fontSize: ".72rem", color: "var(--gray3)", flex: 1 }}>{a.notes}</span>}
                </div>
              )) : <p style={{ color: "var(--gray3)", fontSize: ".84rem", textAlign: "center", padding: 14 }}>No attendance recorded yet.</p>}
            </div>

            <div>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-head"><div className="card-head-left"><Icon name="badges-earned" size={18} /> Badges Earned</div></div>
                <div className="badges-wrap">
                  {badges.length > 0 ? badges.map((b, i) => (
                    <div key={i} className="badge-pill"><span className="b-ico"><Icon name="badges-earned" size={15} /></span><span className="b-nm">{b.badge_name}</span></div>
                  )) : <p style={{ color: "var(--gray3)", fontSize: ".82rem" }}>No badges yet.</p>}
                </div>
              </div>
              <div className="card">
                <div className="card-head"><div className="card-head-left"><Icon name="notifications" size={18} /> Notifications</div></div>
                {notices.length > 0 ? notices.map((n, i) => (
                  <div key={i} style={{ padding: "7px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ fontSize: ".82rem", fontWeight: 600, color: "var(--white)" }}>{n.title}</div>
                    <div style={{ fontSize: ".72rem", color: "var(--gray3)" }}>{n.body} · {n.posted_on}</div>
                  </div>
                )) : <p style={{ color: "var(--gray3)", fontSize: ".82rem" }}>No notifications yet.</p>}
              </div>
            </div>
          </div>

          {doubts.length > 0 && (
            <div className="card">
              <div className="card-head"><div className="card-head-left"><Icon name="help-desk" size={18} /> Recent Doubts &amp; Answers</div></div>
              {doubts.map((d, i) => (
                <div key={i} style={{ padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ fontSize: ".84rem", fontWeight: 600, color: "var(--white)" }}>{d.question}</div>
                  <div style={{ fontSize: ".72rem", color: "var(--gray3)", margin: "3px 0 6px" }}>{d.subject} · {String(d.asked_on || "").slice(0, 10)}</div>
                  {d.answer ? (
                    <div style={{ background: "var(--bg3)", borderLeft: "3px solid var(--green)", borderRadius: 8, padding: "8px 11px", fontSize: ".8rem", color: "var(--gray1)" }}>{d.answer}</div>
                  ) : (
                    <span className="tag tag-yellow">Awaiting teacher&apos;s answer</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </ParentLayout>
  );
}
