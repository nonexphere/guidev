import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { placeholderPages } from "./content/home";
import { LocaleProvider } from "./i18n/LocaleContext";
import { ArticleDetail } from "./pages/ArticleDetail";
import { ArticlesIndex } from "./pages/ArticlesIndex";
import { ContactPage } from "./pages/ContactPage";
import { Home } from "./pages/Home";
import { ManifestoPage } from "./pages/ManifestoPage";
import { PlaceholderPage } from "./pages/PlaceholderPage";
import { AdminArticleEdit } from "./pages/admin/AdminArticleEdit";
import { AdminArticles } from "./pages/admin/AdminArticles";
import { AdminContact } from "./pages/admin/AdminContact";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminManifesto } from "./pages/admin/AdminManifesto";

const shellOnly = Object.entries(placeholderPages).filter(
  ([slug]) => !["manifesto", "artigos", "contato"].includes(slug),
);

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="manifesto" element={<AdminManifesto />} />
            <Route path="contato" element={<AdminContact />} />
            <Route path="artigos" element={<AdminArticles />} />
            <Route path="artigos/:slug" element={<AdminArticleEdit />} />
          </Route>

          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="manifesto" element={<ManifestoPage />} />
            <Route path="artigos" element={<ArticlesIndex />} />
            <Route path="artigos/:slug" element={<ArticleDetail />} />
            <Route path="contato" element={<ContactPage />} />
            {shellOnly.map(([slug, data]) => (
              <Route
                key={slug}
                path={slug}
                element={
                  <PlaceholderPage title={data.title} summary={data.summary} />
                }
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  );
}
