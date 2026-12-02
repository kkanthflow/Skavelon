import { lazy, Suspense } from "react";
import { Redirect, Route, Switch, useLocation } from "wouter";
import { AnimatePresence, MotionConfig } from "framer-motion";
import ErrorBoundary from "./components/ErrorBoundary";
import PageTransition from "./components/PageTransition";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
import Cursor from "./components/motion/Cursor";
import { useRouteSEO } from "./hooks/useSEO";
import Home from "./pages/Home";

// Route-level code splitting: only the homepage ships in the entry bundle.
const Services = lazy(() => import("./pages/Services"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Work = lazy(() => import("./pages/Work"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Approach = lazy(() => import("./pages/Approach"));
const About = lazy(() => import("./pages/About"));
const Careers = lazy(() => import("./pages/Careers"));
const Contact = lazy(() => import("./pages/Contact"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Router() {
  const [location] = useLocation();
  useRouteSEO(location);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location}>
        <Suspense fallback={<div className="min-h-screen bg-obsidian" />}>
          <Switch location={location}>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/services/:slug" component={ServiceDetail} />
            <Route path="/products" component={Products} />
            <Route path="/products/:slug" component={ProductDetail} />
            <Route path="/work" component={Work} />
            <Route path="/work/:slug" component={CaseStudy} />
            <Route path="/approach" component={Approach} />
            <Route path="/about" component={About} />
            <Route path="/careers" component={Careers} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/terms" component={Terms} />

            {/* Legacy URLs from the previous site */}
            <Route path="/cybersecurity"><Redirect to="/services/cybersecurity" replace /></Route>
            <Route path="/app-development"><Redirect to="/services/mobile-development" replace /></Route>

            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <Cursor />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="min-h-screen outline-none">
          <Router />
        </main>
        <SiteFooter />
      </MotionConfig>
    </ErrorBoundary>
  );
}
