"use client";


import { useAuthStore } from "../store/useAuthStore";
import { authService } from "../services/auth.service";
import { useRouter } from "next/navigation";
import { LogOut, User as UserIcon } from "lucide-react";

export function Navbar() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    authService.logout();
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-6 shadow-sm dark:bg-zinc-950 dark:border-zinc-800">
      <div className="flex flex-1 items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight">Task Manager</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 text-white shadow-sm">
              <UserIcon size={16} />
            </div>
            <span className="text-sm font-medium hidden sm:block">{user?.username}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-gradient-to-r from-zinc-100 to-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-sm hover:from-zinc-200 hover:to-zinc-300 dark:border-zinc-750 dark:bg-gradient-to-r dark:from-zinc-800 dark:to-zinc-700 dark:text-zinc-300 dark:hover:from-zinc-700 dark:hover:to-zinc-650 transition-all duration-200 cursor-pointer"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
