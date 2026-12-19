import React, { useState } from "react";
import { Icon } from "./Icon";

export function SessionCard({
  s,
  action,
  role,
  history = [],
  backQuery = "",
}: {
  s: any;
  action: string;
  role: "admin" | "teacher";
  history?: any[];
  backQuery?: string;
}) {
  const [statuses, setStatuses] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const st of s.students || []) {
      init[String(st.id)] = st.status || "present";
    }
    return init;
  });

  const markAll = (val: string) => {
    const next: Record<string, string> = {};
    for (const st of s.students || []) next[String(st.id)] = val;
    setStatuses(next);
  };

  const students: any[] = s.students || [];
  const options: Array<[string, string]> = [
    ["present", "Present"],
    ["absent", "Absent"],
    ["late", "Late"],
    ["cancelled", "Cancelled"],
  ];

  return (
    <div className={`sess${s.locked ? " sess-locked" : ""}`} id={`sess-${s.key}`}>
      <div className="sess-head">
        <div className="sess-time">
          {s.start_time ? (
            <>{s.start_time}–{s.end_time}<span>{s.duration}</span></>
          ) : (
            <>Extra class<span>not on timetable</span></>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div className="sess-title">{s.subject}{s.class_name && s.class_name !== s.subject ? ` · ${s.class_name}` : ""}</div>
          <div className="sess-meta">
            <Icon name="user" size={14} /> {s.teacher_name || "—"} ·{" "}
            <Icon name="users" size={14} /> {students.length ? students.map((st) => st.full_name).join(", ") : "no students"} ·{" "}
            <Icon name="calendar" size={14} /> {s.att_date}{s.day ? ` (${s.day})` : ""}
            {s.meeting_link && (
              <>
                {" · "}
                <a href={s.meeting_link} target="_blank" rel="noopener noreferrer" data-no-spa>
                  <Icon name="video" size={14} /> Meeting link
                </a>
              </>
            )}
          </div>
        </div>
        {s.locked ? (
          <span className="sess-badge lock"><Icon name="lock" size={13} /> {role === "admin" ? "Locked" : "Submitted · locked"}</span>
        ) : s.marked === students.length && students.length > 0 ? (
          <span className="sess-badge done"><Icon name="check-circle" size={13} /> Marked</span>
        ) : s.marked ? (
          <span className="sess-badge part">{s.marked}/{students.length} marked</span>
        ) : (
          <span className="sess-badge todo">Not marked</span>
        )}
      </div>

      {s.locked && (
        <div className="sess-note sess-lock-note">
          Submitted by {s.locked_by} on {s.locked_at}. Locked: read-only.{" "}
          {role === "admin"
            ? "Unlock it below to make a correction."
            : "Only an Admin can change it. If something is wrong, raise a Help Desk ticket."}
        </div>
      )}

      <form method="post" action={action}>
        <input type="hidden" name="timetable_id" value={s.timetable_id} />
        <input type="hidden" name="class_id" value={s.class_id} />
        <input type="hidden" name="att_date" value={s.att_date} />
        <input type="hidden" name="back" value={backQuery} />
        {students.length > 0 ? (
          students.map((st) => {
            const cur = statuses[String(st.id)] || st.status || "present";
            return (
              <div key={st.id} className="sess-row">
                <div className="sess-student">
                  {st.full_name}
                  {st.record && <small>saved by {st.record.marked_by}</small>}
                </div>
                {s.locked ? (
                  <>
                    <div><span className={`sess-status st-${st.status}`}>{st.status}</span></div>
                    <div className="sess-remark">{st.notes || "—"}</div>
                  </>
                ) : (
                  <>
                    <div className="sess-pick">
                      {options.map(([v, lbl]) => (
                        <label key={v}>
                          <input
                            type="radio"
                            name={`status_${st.id}`}
                            value={v}
                            checked={cur === v}
                            onChange={() => setStatuses((prev) => ({ ...prev, [String(st.id)]: v }))}
                          />
                          <span>{lbl}</span>
                        </label>
                      ))}
                    </div>
                    <input className="sess-input" name={`notes_${st.id}`} defaultValue={st.notes || ""} maxLength={300} placeholder="Remarks (optional)" />
                    <input type="hidden" name={`rating_${st.id}`} value={st.rating ?? ""} />
                  </>
                )}
              </div>
            );
          })
        ) : (
          <p className="sess-note">No active students are scheduled in this class on this date.</p>
        )}

        {students.length > 0 && !s.locked && (
          <div className="sess-actions">
            <button type="button" className="sess-btn ghost" onClick={() => markAll("present")}>All Present</button>
            <button type="button" className="sess-btn ghost" onClick={() => markAll("absent")}>All Absent</button>
            <button type="button" className="sess-btn ghost" onClick={() => markAll("cancelled")}>Class Cancelled</button>
            <span style={{ flex: 1 }} />
            {role === "admin" ? (
              <>
                <button className="sess-btn" type="submit" name="action" value="save">
                  <Icon name="save" size={14} /> Save
                </button>
                <button
                  className="sess-btn freeze"
                  type="submit"
                  name="action"
                  value="freeze"
                  onClick={(e) => {
                    if (!window.confirm("Save and lock attendance for this class? Teachers will not be able to change it.")) e.preventDefault();
                  }}
                >
                  <Icon name="lock" size={14} /> Save &amp; Lock
                </button>
              </>
            ) : (
              <>
                <span className="sess-final"><Icon name="lock" size={14} /> Final once submitted</span>
                <button
                  className="sess-btn"
                  type="submit"
                  name="action"
                  value="freeze"
                  onClick={(e) => {
                    if (!window.confirm(`Submit attendance for ${s.subject}${s.start_time ? ` (${s.start_time})` : ""}?\n\nOnce submitted it is locked. Only an Admin can change it.`)) e.preventDefault();
                  }}
                >
                  <Icon name="save" size={14} /> Submit attendance
                </button>
              </>
            )}
          </div>
        )}
      </form>

      {s.locked && role === "admin" && (
        <form method="post" action="/admin/attendance/unlock" style={{ marginTop: 8 }} data-confirm="Unlock this class so its attendance can be corrected?">
          <input type="hidden" name="timetable_id" value={s.timetable_id} />
          <input type="hidden" name="class_id" value={s.class_id} />
          <input type="hidden" name="att_date" value={s.att_date} />
          <input type="hidden" name="back" value={backQuery} />
          <button className="sess-btn ghost" type="submit"><Icon name="unlock" size={14} /> Unlock to correct</button>
        </form>
      )}

      {history.length > 0 && (
        <details className="sess-hist">
          <summary><Icon name="clock" size={14} /> Change history ({history.length})</summary>
          {history.map((h, i) => (
            <div key={i}>
              {h.changed_at} · <b>{h.actor_name}</b> ({h.actor_role}) ·{" "}
              {h.action === "frozen"
                ? "submitted and locked it"
                : h.action === "unlocked"
                  ? "unlocked it"
                  : h.action === "marked"
                    ? `marked ${h.full_name} as ${h.new_status}`
                    : `changed ${h.full_name}: ${h.old_status} → ${h.new_status}`}
              {h.detail ? ` — “${h.detail}”` : ""}
            </div>
          ))}
        </details>
      )}
    </div>
  );
}
