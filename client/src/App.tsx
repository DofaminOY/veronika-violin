import { languages } from "../../shared/contentModel";
import { Navigate, Routes, Route } from "react-router-dom";
import { PublicLayout } from "./components/layout/PublicLayout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Gallery } from "./pages/Gallery";
import { Repertoire } from "./pages/Repertoire";
import { Testimonials } from "./pages/Testimonials";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";
import { Legal } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { lazy, Suspense } from "react";
const Studio = lazy(() =>
  import("./features/studio/Studio").then((m) => ({ default: m.Studio })),
);
export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/de" replace />} />
      <Route
        path="/admin/*"
        element={
          <Suspense
            fallback={
              <div className="studio-login">
                <div className="studio-loading">VERONIKA STUDIO · lädt…</div>
              </div>
            }
          >
            <Studio />
          </Suspense>
        }
      />
      {languages.map((l) => (
        <Route key={l} path={l} element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:service" element={<ServiceDetail />} />
          <Route path="gallery/photos" element={<Gallery kind="image" />} />
          <Route path="gallery/videos" element={<Gallery kind="video" />} />
          <Route path="repertoire" element={<Repertoire />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="impressum" element={<Legal type="impressum" />} />
          <Route path="privacy" element={<Legal type="privacy" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      ))}
      <Route path="*" element={<PublicLayout />}>
        <Route index element={<NotFound />} />
      </Route>
    </Routes>
  );
}
