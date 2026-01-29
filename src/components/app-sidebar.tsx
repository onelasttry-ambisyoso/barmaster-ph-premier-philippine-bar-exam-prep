import React from "react";
import { LayoutDashboard, BookText, Zap, Settings, ShieldCheck, BarChart3, Scale } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarSeparator,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Link, useLocation } from "react-router-dom";
export function AppSidebar(): JSX.Element {
  let location;
  try {
    location = useLocation();
  } catch (e) {
    // Fallback if rendered outside Router context
    location = { pathname: window.location.pathname };
  }

  const isPathActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link to="/" className="flex items-center gap-3 px-2 py-2 hover:bg-accent/50 rounded-lg transition-colors">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-serif font-bold tracking-tight">BarMaster.PH</span>
            <span className="text-[10px] text-muted-foreground uppercase font-sans font-bold">Lex Vera</span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isPathActive("/")}>
                <Link to="/">
                  <LayoutDashboard className="w-4 h-4" /> <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isPathActive("/browse")}>
                <Link to="/browse">
                  <BookText className="w-4 h-4" /> <span>Codal Library</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isPathActive("/reviews")}>
                <Link to="/reviews">
                  <Zap className="w-4 h-4" /> <span>Review Queue</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isPathActive("/stats")}>
                <Link to="/stats">
                  <BarChart3 className="w-4 h-4" /> <span>Mastery Analytics</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="#" onClick={(e) => { e.preventDefault(); alert("Educational tool only. Always verify text with the Official Gazette."); }}>
                   <Scale className="w-4 h-4" /> <span>Legal Disclaimer</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isPathActive("/settings")}>
                <Link to="/settings">
                  <Settings className="w-4 h-4" /> <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-4 py-4 text-[10px] text-muted-foreground font-sans uppercase tracking-widest font-bold">
          v1.0.0 Stable
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}