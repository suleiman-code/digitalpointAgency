/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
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
import Login from "./components/Login";
import { supabase } from "./lib/supabase";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [activeService, setActiveService] = useState<string | null>(null);
  const [activeBlogId, setActiveBlogId] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  const navigateToDashboard = (serviceTitle?: string) => {
    if (currentPage === "home" && !serviceTitle) {
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setActiveService(serviceTitle || null);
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
          await supabase.auth.signOut();
          setIsLoggedIn(false);
          setCurrentPage("home");
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        onBlogClick={() => navigateToBlogs()} 
        onHomeClick={() => setCurrentPage("home")} 
        onServicesClick={() => navigateToDashboard()}
        onSectionClick={scrollToSection}
        onAdminClick={() => setCurrentPage("admin")}
      />
      <main>
        {currentPage === "home" ? (
          <>
            <div id="hero"><Hero /></div>
            <Marquee />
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
        ) : (
          <ServicesDashboard 
            onBack={() => goBack("services")} 
            activeServiceTitle={activeService}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}

