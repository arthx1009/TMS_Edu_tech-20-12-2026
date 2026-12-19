import React, { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { SpaProvider, useSpa } from "@/context/SpaContext";
import { PAGE_REGISTRY } from "@/pages/registry";

const StudioApp = lazy(() => import("@/studio/App"));

function SpaLoaderScreen({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="tx-spa-splash" role="status" aria-live="polite">
      <div className="tx-spa-spinner" />
      <span>{label}</span>
    </div>
  );
}

function SpaPageRenderer() {
  const { payload, error, reload } = useSpa();

  if (error) {
    return (
      <div className="tx-spa-splash">
        <p style={{ fontWeight: 700, marginBottom: 8 }}>Could not load this page</p>
        <p style={{ opacity: 0.75, marginBottom: 16 }}>{error}</p>
        <button type="button" className="btn btn-purple" onClick={() => void reload()}>
          Try again
        </button>
      </div>
    );
  }

  if (!payload) {
    return <SpaLoaderScreen label="Loading TarvyX…" />;
  }

  const Page = PAGE_REGISTRY[payload.template];
  if (!Page) {
    return (
      <div className="tx-spa-splash">
        <p style={{ fontWeight: 700, marginBottom: 8 }}>Page not registered: {payload.template}</p>
        <a href={`${window.location.pathname}${window.location.search}${window.location.search ? "&" : "?"}ssr=1`} data-no-spa>
          Open server-rendered page
        </a>
      </div>
    );
  }

  return <Page payload={payload} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <SpaProvider>
          <Routes>
            <Route
              path="/teacher/studio/*"
              element={
                <Suspense fallback={<SpaLoaderScreen label="Opening Teaching Studio…" />}>
                  <StudioApp />
                </Suspense>
              }
            />
            <Route path="*" element={<SpaPageRenderer />} />
          </Routes>
        </SpaProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
