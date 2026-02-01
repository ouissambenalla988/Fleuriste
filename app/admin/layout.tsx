<<<<<<< HEAD
import React from "react"
import { AdminSidebar } from "@/components/admin/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />
      <div className="lg:pl-64">
=======
"use client";

import React, { useEffect, useState } from "react";
import { AdminSidebar } from "@/components/admin/sidebar";
import { usePathname } from "next/navigation";


export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("adminSidebarCollapsed");
    if (saved !== null) {
      setIsCollapsed(saved === "true");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("adminSidebarCollapsed", String(isCollapsed));
  }, [isCollapsed]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === "adminSidebarCollapsed" && event.newValue !== null) {
        setIsCollapsed(event.newValue === "true");
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return (
    <div className="min-h-screen bg-background">
      {!isLogin && (
        <AdminSidebar
          collapsed={isCollapsed}
          onToggle={() => setIsCollapsed((prev) => !prev)}
        />
      )}
      <div className={!isLogin ? (isCollapsed ? "lg:pl-16" : "lg:pl-64") : undefined}>
>>>>>>> c418e50 (Site web Fleuriste)
        <main className="min-h-screen p-4 pt-16 lg:p-8 lg:pt-8">{children}</main>
      </div>
    </div>
  );
}
