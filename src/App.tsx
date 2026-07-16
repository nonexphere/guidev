import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { LocaleProvider } from "./i18n/LocaleContext";
import { ThemeProvider } from "./theme/ThemeContext";
import { ArticleDetail } from "./pages/ArticleDetail";
import { ArticlesIndex } from "./pages/ArticlesIndex";
import { BibliotecaPage } from "./pages/BibliotecaPage";
import { ContactPage } from "./pages/ContactPage";
import { Home } from "./pages/Home";
import { IniciativasPage } from "./pages/IniciativasPage";
import { ManifestoPage } from "./pages/ManifestoPage";
import { ProjetoDetail } from "./pages/ProjetoDetail";
import { ProjetosIndex } from "./pages/ProjetosIndex";
import { AdminArticleEdit } from "./pages/admin/AdminArticleEdit";
import { AdminArticles } from "./pages/admin/AdminArticles";
import { AdminContact } from "./pages/admin/AdminContact";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminManifesto } from "./pages/admin/AdminManifesto";

export default function App() {
  return (
    <ThemeProvider>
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
              <Route path="projetos" element={<ProjetosIndex />} />
              <Route path="projetos/:slug" element={<ProjetoDetail />} />
              <Route path="iniciativas" element={<IniciativasPage />} />
              <Route path="instituto" element={<IniciativasPage />} />
              <Route path="biblioteca" element={<BibliotecaPage />} />
              <Route path="contato" element={<ContactPage />} />
              <Route path="ecossistema" element={<Navigate to="/projetos" replace />} />
              <Route path="laboratorio" element={<Navigate to="/projetos/laboratorio-de-ia" replace />} />
              <Route path="arquiteturas" element={<Navigate to="/projetos/arquiteturas-para-escala" replace />} />
              <Route path="pesquisa" element={<Navigate to="/biblioteca" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LocaleProvider>
    </ThemeProvider>
  );
}
