import { MOCK_AGENTS } from "@/types/fixtures"
import { Bot, Settings2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Agents() {
    return (
        <div className="flex flex-col space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Agents</h1>
                    <p className="text-muted-foreground mt-1">Configure capabilities of your OpenClaw agents.</p>
                </div>
                <Button>
                    Config New Agent
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MOCK_AGENTS.map((agent) => (
                    <Card key={agent.id} className="relative overflow-hidden border-border/50">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-lg font-medium">
                                {agent.name}
                            </CardTitle>
                            <Bot className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-2 mt-2">
                                <Badge variant="outline" className="capitalize">
                                    {agent.type}
                                </Badge>
                                <Badge variant="secondary" className="font-mono text-xs">
                                    Project ID: {agent.project_id?.slice(0, 8)}
                                </Badge>
                            </div>
                            <div className="mt-4 pt-4 border-t border-border/50 flex justify-between items-center">
                                <div className="text-xs text-muted-foreground flex gap-1">
                                    {Object.keys(agent.config_json).length} rules configured
                                </div>
                                <Button variant="ghost" size="sm" className="h-8">
                                    <Settings2 className="mr-2 h-4 w-4" /> Edit
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
