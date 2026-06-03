import { Outlet } from "react-router-dom"

import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-screen-2xl flex-col lg:flex-row gap-6 px-4 sm:px-6 lg:px-8 py-6">
        <Sidebar />

        <main className="flex-1 min-w-0">
          <Navbar />
          <div className="mt-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
