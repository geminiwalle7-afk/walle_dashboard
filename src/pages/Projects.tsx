import { MOCK_PROJECTS, MOCK_TASKS } from "@/types/fixtures"
import { FolderGit2, Calendar, PlusCircle, Activity } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Projects() {
    return (
        <div className="flex flex-col space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Active Projects</h1>
                    <p className="text-muted-foreground mt-1">Workspaces containing specific agent goals and context.</p>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create Project
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {MOCK_PROJECTS.map((project) => {
                    const projectTasks = MOCK_TASKS.filter(t => t.project_id === project.id)
                    const running = projectTasks.filter(t => t.status === "running").length
                    const queued = projectTasks.filter(t => t.status === "queued").length
                    const total = projectTasks.length || 1 // avoid div by zero

                    return (
                        <Card key={project.id} className="flex flex-col hover:border-primary/50 transition-colors">
                            <CardHeader>
                                <div className="flex items-center justify-between mb-2">
                                    <Badge variant="outline" className="text-xs font-normal">
                                        <FolderGit2 className="mr-1 h-3 w-3" />
                                        ID: {project.id.slice(0, 8)}
                                    </Badge>
                                    {(running > 0 || queued > 0) && (
                                        <div className="flex items-center text-xs text-primary font-medium">
                                            <Activity className="mr-1 h-3 w-3 animate-pulse" />
                                            {running} active, {queued} queued
                                        </div>
                                    )}
                                </div>
                                <CardTitle>{project.name}</CardTitle>
                                <CardDescription>{project.description || "No description provided."}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                {/* Visual quick task breakdown */}
                                <div className="flex w-full h-2 rounded-full overflow-hidden bg-muted">
                                    <div className="bg-green-500" style={{ width: `${(projectTasks.filter(t => t.status === "succeeded").length / total) * 100}%` }} />
                                    <div className="bg-red-500" style={{ width: `${(projectTasks.filter(t => t.status === "failed").length / total) * 100}%` }} />
                                    <div className="bg-blue-500 animate-pulse" style={{ width: `${(running / total) * 100}%` }} />
                                    <div className="bg-gray-400" style={{ width: `${(queued / total) * 100}%` }} />
                                </div>
                                <div className="flex space-x-4 mt-3 text-xs text-muted-foreground">
                                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-1" /> Done</span>
                                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-1" /> Executing</span>
                                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-1" /> Failed</span>
                                </div>
                            </CardContent>
                            <CardFooter className="border-t border-border/50 pt-4 flex justify-between">
                                <div className="flex items-center text-xs text-muted-foreground">
                                    <Calendar className="mr-1 h-3 w-3" />
                                    Updated {new Date(project.updated_at).toLocaleDateString()}
                                </div>
                                <Button variant="secondary" size="sm">Open Console</Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
