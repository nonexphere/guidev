import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { placeholderPages } from "./content/home";
import { Home } from "./pages/Home";
import { PlaceholderPage } from "./pages/PlaceholderPage";

const shellRoutes = Object.entries(placeholderPages);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          {shellRoutes.map(([slug, data]) => (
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
  );
}
