
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ProjectHub } from './pages/ProjectHub';
import { Archive } from './pages/Archive';
import { Events } from './pages/Events';
import { Projects } from './pages/Projects';
import { Tutorials } from './pages/Tutorials';
import { Blog } from './pages/Blog';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="tutorials" element={<Tutorials />} />
            <Route path="projects" element={<Projects />} />
            <Route path="events" element={<Events />} />
          </Route>

          {/* Routes without the TopNavBar layout (handled by SideNavBar inside) */}
          <Route path="/hub" element={<Layout hideTopNav={true} />}>
            <Route index element={<ProjectHub />} />
            <Route path="*" element={<ProjectHub />} />
          </Route>

          <Route path="/archive" element={<Layout hideTopNav={true} />}>
            <Route index element={<Archive />} />
            <Route path="*" element={<Archive />} />
          </Route>

          <Route path="/blog" element={<Layout hideTopNav={true} />}>
            <Route index element={<Blog />} />
            <Route path="*" element={<Blog />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
