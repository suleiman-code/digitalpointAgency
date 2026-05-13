/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

import ServiceGrid from "./components/ServiceGrid";
import StatsTestimonials from "./components/StatsTestimonials";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Blogs from "./components/Blogs";
import ServicesDashboard from "./components/ServicesDashboard";
import AgencyServicesList from "./components/AgencyServicesList";
import FeaturedBlogs from "./components/FeaturedBlogs";
import AdminPanel from "./components/AdminPanel";
import About from "./components/About";
import Privacy from "./components/Privacy";
import Terms from "./components/Terms";
import Login from "./components/Login";
import { supabase } from "./lib/supabase";
import FreeAuditForm from "./components/FreeAuditForm";

export default function App() {
  // Initialize from localStorage or default to "home"
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      return localStorage.getItem("digitalPoint_currentPage") || "home";
    } catch {
      return "home";
    }
  });
  
  const [activeServiceKey, setActiveServiceKey] = useState<string | null>(null);
  const [activeBlogId, setActiveBlogId] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showFreeAudit, setShowFreeAudit] = useState(false);

  // Sync currentPage with localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("digitalPoint_currentPage", currentPage);
    } catch {
      /* private mode / blocked storage */
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [currentPage]);

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigateToDashboard = (serviceKey?: string) => {
    if (currentPage === "home" && !serviceKey) {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setActiveServiceKey(serviceKey || null);
    setCurrentPage("services");
  };

  const navigateToBlogs = (blogId?: number) => {
    if (currentPage === "home" && (blogId === null || blogId === undefined)) {
      document.getElementById("insights")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setActiveBlogId(blogId || null);
    setCurrentPage("blog");
  };

  const goBack = (targetId: string) => {
    setCurrentPage("home");
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const scrollToSection = (id: string) => {
    if (currentPage !== "home") {
      setCurrentPage("home");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === "a") {
        setCurrentPage("admin");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  if (currentPage === "admin") {
    if (!isLoggedIn) {
      return (
        <Login 
          onLogin={() => setIsLoggedIn(true)} 
          onBack={() => setCurrentPage("home")} 
        />
      );
    }
    return (
      <AdminPanel 
        onLogout={async () => {
          try {
            await supabase.auth.signOut();
            // Force state update regardless of event listener
            setIsLoggedIn(false);
            setCurrentPage("home");
            // Clear any local storage that might be persisting
            try {
              localStorage.removeItem("digitalPoint_currentPage");
            } catch {
              /* ignore */
            }
          } catch (err) {
            console.error("Logout Error:", err);
            // Fallback: just clear state locally
            setIsLoggedIn(false);
            setCurrentPage("home");
          }
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/80">
      <Helmet>
        <title>
          {currentPage === "home" ? "Digital Point | Performance Marketing Agency" : 
           currentPage === "admin" ? "Admin Access | Digital Point" :
           currentPage === "blog" ? "Insights & Strategy | Digital Point Blog" :
           currentPage === "about" ? "About Our Agency | Digital Point" :
           currentPage === "privacy" ? "Privacy & Security | Digital Point" :
           currentPage === "terms" ? "Terms & Conditions | Digital Point" :
           "Services & Growth Solutions | Digital Point"}
        </title>
        <meta name="description" content={
          currentPage === "home" ? "Digital Point is a premier marketing agency specializing in SEO, PPC, and high-performance digital systems." :
          currentPage === "blog" ? "Explore deep-dives into marketing and growth strategies." :
          "Overview of Digital Point's performance marketing services."
        } />
      </Helmet>
      <Navbar 
        onBlogClick={() => navigateToBlogs()} 
        onHomeClick={() => setCurrentPage("home")} 
        onServicesClick={() => navigateToDashboard()}
        onAboutClick={() => setCurrentPage("about")}
        onSectionClick={scrollToSection}
        onFreeAuditClick={() => setShowFreeAudit(true)}
        onAdminClick={() => setCurrentPage("admin")}
        currentPage={currentPage}
      />
      <main className="min-w-0 w-full overflow-x-hidden">
        {currentPage === "home" ? (
          <>
            <div id="hero"><Hero /></div>
            <div id="services">
              <AgencyServicesList onServiceClick={(title) => navigateToDashboard(title)} />
            </div>
            <ServiceGrid />
            <div id="insights">
              <FeaturedBlogs onBlogClick={(id) => navigateToBlogs(id)} />
            </div>
            <StatsTestimonials />
            <div id="process"><Process /></div>
            <div id="contact"><Contact /></div>
            
            {/* Admin Access (Shortcut: Shift + A) */}
            <div 
              className="py-2 text-center text-[10px] text-slate-300 hover:text-brand cursor-pointer select-none transition-colors"
              onClick={() => setCurrentPage("admin")}
            >
              System Command Hub
            </div>
          </>
        ) : currentPage === "blog" ? (
          <Blogs 
            onBack={() => goBack("insights")} 
            activeId={activeBlogId} 
          />
        ) : currentPage === "about" ? (
          <About onBack={() => setCurrentPage("home")} />
        ) : currentPage === "privacy" ? (
          <Privacy onBack={() => setCurrentPage("home")} />
        ) : currentPage === "terms" ? (
          <Terms onBack={() => setCurrentPage("home")} />
        ) : (
          <ServicesDashboard 
            onBack={() => goBack("services")} 
            activeServiceKey={activeServiceKey}
          />
        )}
      </main>
      <Footer 
        onHomeClick={() => setCurrentPage("home")}
        onAboutClick={() => setCurrentPage("about")}
        onServicesClick={() => navigateToDashboard()}
        onBlogClick={() => navigateToBlogs()}
        onSectionClick={scrollToSection}
        onAdminClick={() => setCurrentPage("admin")}
        onPrivacyClick={() => setCurrentPage("privacy")}
        onTermsClick={() => setCurrentPage("terms")}
      />
      {showFreeAudit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFreeAudit(false)} />
          <div className="relative z-10 max-w-3xl w-full mx-4">
            <button onClick={() => setShowFreeAudit(false)} className="absolute -top-6 right-0 text-white bg-transparent">Close</button>
            <FreeAuditForm onClose={() => setShowFreeAudit(false)} />
          </div>
        </div>
      )}
    </div>
  );
}