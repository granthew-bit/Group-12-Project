import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { LayoutDashboard } from "lucide-react";
import { SiFacebook, SiInstagram, SiGoogle, SiTiktok } from "react-icons/si";

const channels = [
  {
    name: "Facebook",
    icon: SiFacebook,
    connected: true,
    spend: "$5.2k",
    conversions: 98,
  },
  {
    name: "Instagram",
    icon: SiInstagram,
    connected: true,
    spend: "$3.5k",
    conversions: 142,
  },
  {
    name: "Google Ads",
    icon: SiGoogle,
    connected: true,
    spend: "$2.8k",
    conversions: 76,
  },
  {
    name: "TikTok",
    icon: SiTiktok,
    connected: true,
    spend: "$500",
    conversions: 18,
  },
];

export function AppSidebar() {
  return (
    <Sidebar data-testid="sidebar-main">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="#" data-testid="link-dashboard">
                    <LayoutDashboard className="h-4 w-4" />
                    <span>Dashboard</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Marketing Channels</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {channels.map((channel) => (
                <SidebarMenuItem key={channel.name}>
                  <SidebarMenuButton asChild className="h-auto py-3" data-testid={`link-channel-${channel.name.toLowerCase()}`}>
                    <a href="#" className="flex flex-col items-start gap-2">
                      <div className="flex items-center gap-2 w-full">
                        <channel.icon className="h-4 w-4" />
                        <span className="flex-1">{channel.name}</span>
                        {channel.connected && (
                          <Badge variant="secondary" className="text-xs">
                            Active
                          </Badge>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground w-full">
                        {channel.spend} • {channel.conversions} conv.
                      </div>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
