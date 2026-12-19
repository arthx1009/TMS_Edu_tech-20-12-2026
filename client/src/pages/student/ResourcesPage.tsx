import React, { useState } from "react";
import { StudentLayout } from "@/components/layout/StudentLayout";
import { Icon } from "@/components/Icon";
import { CourseIcon } from "@/components/CourseIcon";
import { useSpa } from "@/context/SpaContext";
import type { SpaPayload } from "@/types/spa";

export function ResourcesPage({ payload }: { payload: SpaPayload }) {
  const c = payload.context;
  const { navigateTo } = useSpa();
  const subjects: string[] = c.subjects || [];
  const resources: any[] = c.resources || [];
  const activeSubject = c.active_subject || "";
  const [bookmarks, setBookmarks] = useState<Record<number, boolean>>(() => {
    const m: Record<number, boolean> = {};
    for (const r of resources) m[r.id] = Boolean(r.bookmarked);
    return m;
  });

  const toggleBM = async (id: number) => {
    const res = await fetch("/resources/bookmark", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `resource_id=${id}`,
    });
    const d = await res.json();
    setBookmarks((prev) => ({ ...prev, [id]: Boolean(d.bookmarked) }));
  };

  return (
    <StudentLayout title="Resources" page="resources" context={c} assetV={payload.globals.asset_v} aiTutorOn={payload.globals.ai_tutor_on} avatarIds={payload.globals.avatar_ids}>
      <div className="folder-row">
        <div className={`folder-btn${!activeSubject ? " active" : ""}`} onClick={() => void navigateTo("/resources")}>
          <span className="f-ico"><span className="ic-plain"><Icon name="resources" size={18} /></span></span>
          <span className="f-nm">All</span>
        </div>
        {subjects.map((s) => (
          <div key={s} className={`folder-btn${activeSubject === s ? " active" : ""}`} onClick={() => void navigateTo(`/resources?subject=${encodeURIComponent(s)}`)}>
            <span className="f-ico"><CourseIcon course={s} size={18} /></span>
            <span className="f-nm">{s.slice(0, 10)}</span>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-head">
          <div className="card-head-left">{activeSubject || "All Resources"}</div>
          <span style={{ fontSize: ".7rem", color: "var(--gray3)" }}><span className="ei"><Icon name="star" /></span> bookmark for revision</span>
        </div>
        {resources.length > 0 ? resources.map((r) => (
          <div key={r.id} className="res-item" data-search={`${r.title} ${r.subject} ${r.rtype}`}>
            <div className="res-ico"><span className="ic-plain"><Icon name="resources" size={18} /></span></div>
            <span className="res-name">{r.title}</span>
            <span className={`tag ${r.rtype === "Video" ? "tag-coral" : r.rtype === "Quiz" ? "tag-green" : r.rtype === "PDF" ? "tag-purple" : "tag-yellow"}`}>{r.rtype}</span>
            <a href={r.url} target="_blank" rel="noopener noreferrer" data-no-spa className="btn btn-ghost btn-xs">Open ↗</a>
            <button type="button" className={`bm-btn${bookmarks[r.id] ? " on" : ""}`} onClick={() => void toggleBM(r.id)} aria-label="Bookmark" />
          </div>
        )) : (
          <p style={{ color: "var(--gray3)", textAlign: "center", padding: 20 }}>No resources here yet.</p>
        )}
      </div>
    </StudentLayout>
  );
}
