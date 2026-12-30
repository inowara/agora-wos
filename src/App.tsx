import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProgressProvider } from './context/ProgressContext'
import { AppShell } from './components/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { SectionsPage } from './pages/SectionsPage'
import { SectionPage } from './pages/SectionPage'
import { LessonPage } from './pages/LessonPage'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { ExamPage } from './pages/ExamPage'

// Atlas (mapy + d3-geo) jest ładowany osobno, żeby nie powiększać głównego pakietu aplikacji.
const AtlasPage = lazy(() => import('./pages/AtlasPage').then((module) => ({ default: module.AtlasPage })))
// Zadania (baza 1493 zadań CKE) też mają własny pakiet — dane działów pobierają się dopiero po wejściu w dział.
const ZadaniaPage = lazy(() => import('./pages/ZadaniaPage').then((module) => ({ default: module.ZadaniaPage })))

// Router musi znać prefiks, pod którym strona jest hostowana (np. /agora-wos/ na GitHub Pages).
const basename = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ProgressProvider>
        <Routes>
          <Route
            path="/"
            element={
              <AppShell>
                <DashboardPage />
              </AppShell>
            }
          />
          <Route
            path="/dzialy"
            element={
              <AppShell>
                <SectionsPage />
              </AppShell>
            }
          />
          <Route
            path="/dzial/:sectionId"
            element={
              <AppShell>
                <SectionPage />
              </AppShell>
            }
          />
          <Route path="/lekcja/:lessonId" element={<LessonPage />} />
          <Route
            path="/fiszki"
            element={
              <AppShell>
                <FlashcardsPage />
              </AppShell>
            }
          />
          <Route
            path="/atlas"
            element={
              <AppShell>
                <Suspense
                  fallback={
                    <div className="page atlas-suspense" role="status">
                      Ładowanie atlasu…
                    </div>
                  }
                >
                  <AtlasPage />
                </Suspense>
              </AppShell>
            }
          />
          <Route
            path="/zadania"
            element={
              <AppShell>
                <Suspense
                  fallback={
                    <div className="page zadania-suspense" role="status">
                      Ładowanie zadań…
                    </div>
                  }
                >
                  <ZadaniaPage />
                </Suspense>
              </AppShell>
            }
          />
          <Route
            path="/egzamin"
            element={
              <AppShell>
                <ExamPage />
              </AppShell>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ProgressProvider>
    </BrowserRouter>
  )
}
