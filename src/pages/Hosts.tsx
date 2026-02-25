import { MOCK_HOSTS } from "@/types/fixtures"
import { BatteryWarning, Link, MonitorSmartphone, PlusCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Hosts() {
    return (
        <div className="flex flex-col space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">OpenClaw Hosts</h1>
                    <p className="text-muted-foreground mt-1">Manage physical machines running local DeepAgents.</p>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Register New Host
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {MOCK_HOSTS.map((host) => (
                    <Card key={host.id} className="relative overflow-hidden border-border/50">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-lg font-medium">
                                {host.name}
                            </CardTitle>
                            <MonitorSmartphone className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center space-x-2 mt-2">
                                <Badge variant={host.status === "online" ? "default" : "secondary"}>
                                    {host.status === "online" ? "Online" : "Offline / Unknown"}
                                </Badge>
                                <div className="text-xs text-muted-foreground">
                                    v{host.agent_version}
                                </div>
                            </div>
                            <div className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                    <Link className="mr-2 h-4 w-4" />
                                    <span>{host.connection_type}</span>
                                </div>
                                <div className="flex items-center">
                                    <BatteryWarning className="mr-2 h-4 w-4" />
                                    <span>Last Seen: {new Date(host.last_seen_at).toLocaleTimeString()}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
