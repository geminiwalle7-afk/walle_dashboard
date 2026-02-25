import { MOCK_TASKS, MOCK_AGENTS } from "@/types/fixtures"
import { Play, RotateCcw, Square, Terminal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function Tasks() {
    const runningTask = MOCK_TASKS.find(t => t.status === "running")
    const queuedTasks = MOCK_TASKS.filter(t => t.status === "queued")
    const historyTasks = MOCK_TASKS.filter(t => t.status === "succeeded" || t.status === "failed" || t.status === "cancelled")

    return (
        <div className="flex flex-col space-y-6 max-w-6xl mx-auto pb-10">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Tasks Console</h1>
                <Button variant="secondary" className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50">
                    <Play className="mr-2 h-4 w-4" /> Run 1-Click Demo
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Active Task / Terminal Area */}
                <Card className="md:col-span-2 flex flex-col h-[600px] border-primary/20 shadow-md">
                    <CardHeader className="border-b bg-muted/40 py-3">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-2">
                                <Terminal className="h-5 w-5 text-primary" />
                                <CardTitle className="text-base font-medium">
                                    {runningTask ? "Active Task Execution" : "No Active Task"}
                                </CardTitle>
                            </div>
                            {runningTask && (
                                <Badge className="animate-pulse bg-blue-500 hover:bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                                    RUNNING
                                </Badge>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="flex-1 p-0 overflow-hidden flex flex-col">
                        <div className="p-4 border-b bg-muted/20 text-sm">
                            <div className="font-medium">{runningTask?.title || "Idle"}</div>
                            <div className="text-muted-foreground whitespace-nowrap overflow-hidden text-ellipsis">
                                {runningTask?.input_payload.prompt || "Waiting for tasks in queue..."}
                            </div>
                        </div>

                        <ScrollArea className="flex-1 bg-[#1A1B26] text-[#A9B1D6] p-4 font-mono text-sm leading-relaxed">
                            {/* Simulated console output */}
                            {runningTask ? (
                                <>
                                    <div className="text-green-400">[{new Date(runningTask.started_at!).toLocaleTimeString()}] [SYSTEM] Task initialized. Host: {runningTask.host_id}</div>
                                    <div className="text-blue-400">[{new Date(runningTask.started_at!).toLocaleTimeString()}] [AGENT] Selected agent: {MOCK_AGENTS.find(a => a.id === runningTask.agent_id)?.name}</div>
                                    <div className="text-purple-400">[{new Date(runningTask.started_at!).toLocaleTimeString()}] [TOOL] Executing `bash` command inside workspace...</div>
                                    <div className="text-white mt-2">  $ npm update</div>
                                    <div className="text-gray-400">  &gt; Fetching dependencies...</div>
                                    <div className="text-gray-400">  &gt; Resolved 1500 packages.</div>
                                    <div className="text-yellow-400 animate-pulse mt-1">_</div>
                                </>
                            ) : (
                                <div className="text-gray-500 h-full flex items-center justify-center">
                                    System standby. Awaiting instructions.
                                </div>
                            )}
                        </ScrollArea>

                        <div className="p-2 border-t bg-muted/40 flex justify-end space-x-2">
                            <Button variant="outline" size="sm" disabled={!runningTask}>
                                <Square className="mr-2 h-4 w-4" /> Cancel
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Queue & History Panel */}
                <div className="flex flex-col space-y-6">
                    <Card className="flex-1">
                        <CardHeader className="py-3 border-b">
                            <CardTitle className="text-sm font-medium flex justify-between">
                                Priority Queue
                                <Badge variant="secondary">{queuedTasks.length}</Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ScrollArea className="h-[250px]">
                                {queuedTasks.map(t => (
                                    <div key={t.id} className="p-3 border-b border-border/50 hover:bg-muted/50 transition-colors text-sm">
                                        <div className="font-medium truncate">{t.title}</div>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-xs text-muted-foreground">Pri: {t.priority}</span>
                                            <Button variant="ghost" size="icon" className="h-6 w-6"><Play className="h-3 w-3" /></Button>
                                        </div>
                                    </div>
                                ))}
                            </ScrollArea>
                        </CardContent>
                    </Card>

                    <Card className="flex-1">
                        <CardHeader className="py-3 border-b">
                            <CardTitle className="text-sm font-medium flex justify-between">
                                Recent History
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <ScrollArea className="h-[200px]">
                                {historyTasks.map(t => (
                                    <div key={t.id} className="p-3 border-b border-border/50 hover:bg-muted/50 transition-colors text-sm">
                                        <div className="flex justify-between items-start">
                                            <div className="font-medium truncate pr-2">{t.title}</div>
                                            <Badge variant={t.status === "succeeded" ? "default" : "destructive"} className="text-[10px] uppercase h-4 px-1">
                                                {t.status}
                                            </Badge>
                                        </div>
                                        <div className="flex text-xs text-muted-foreground mt-1 justify-between items-center">
                                            <span>{new Date(t.finished_at!).toLocaleTimeString()}</span>
                                            <Button variant="ghost" size="icon" className="h-6 w-6"><RotateCcw className="h-3 w-3" /></Button>
                                        </div>
                                    </div>
                                ))}
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
