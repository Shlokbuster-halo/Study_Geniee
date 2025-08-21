'use client';
import React from 'react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Bot, BrainCircuit, LayoutDashboard, Settings, LogOut } from 'lucide-react';

const Logo = () => (
  <div className="flex items-center gap-2 px-2 py-1">
    <BrainCircuit className="h-8 w-8 text-primary" />
    <h1 className="text-xl font-bold text-foreground">StudyFlow AI</h1>
  </div>
);

export default function AppSidebar() {
  const pathname = usePathname();
  const navItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/materials', label: 'Materials', icon: BookOpen },
    { href: '/study-plan', label: 'Study Plan', icon: BrainCircuit },
    { href: '/tutor', label: 'AI Tutor', icon: Bot },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-between">
        <Logo />
        <SidebarTrigger className="md:hidden mr-2"/>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton 
                  isActive={item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)} 
                  tooltip={item.label}
                  className="justify-start"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings" className="justify-start">
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Logout" className="justify-start">
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
