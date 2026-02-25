import { useEffect, useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { supabase } from "@/lib/supabase"
import type { Session } from "@supabase/supabase-js"

import AppLayout from "./layouts/AppLayout"
import Dashboard from "./pages/Dashboard"
import Hosts from "./pages/Hosts"
import Projects from "./pages/Projects"
import Tasks from "./pages/Tasks"
import Agents from "./pages/Agents"
import Integrations from "./pages/Integrations"
import AuthPage from "./pages/AuthPage"
import { TooltipProvider } from "@/components/ui/tooltip"

function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>
  }

  if (!session) {
    return <AuthPage />
  }

  return (
    <TooltipProvider>
      <Router>
        <Routes>
          <Route element={<AppLayout session={session} />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/hosts" element={<Hosts />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/integrations" element={<Integrations />} />
          </Route>
        </Routes>
      </Router>
    </TooltipProvider>
  )
}

export default App
