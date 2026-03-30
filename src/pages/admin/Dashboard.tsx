import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, Users, Eye, MessageCircle, TrendingUp, Globe } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const Dashboard = () => {
  const [stats, setStats] = useState({ properties: 0, leads: 0, available: 0, sold: 0 });
  const [viewStats, setViewStats] = useState({ totalViews: 0, uniqueVisitors: 0, todayViews: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [{ count: properties }, { count: leads }, { count: available }, { count: sold }] = await Promise.all([
        supabase.from("properties").select("*", { count: "exact", head: true }),
        supabase.from("leads").select("*", { count: "exact", head: true }),
        supabase.from("properties").select("*", { count: "exact", head: true }).eq("status", "available"),
        supabase.from("properties").select("*", { count: "exact", head: true }).eq("status", "sold"),
      ]);
      setStats({
        properties: properties || 0,
        leads: leads || 0,
        available: available || 0,
        sold: sold || 0,
      });
    };

    const fetchViewStats = async () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const [{ count: totalViews }, { data: uniqueData }, { count: todayViews }] = await Promise.all([
        supabase.from("page_views").select("*", { count: "exact", head: true }),
        supabase.from("page_views").select("visitor_id"),
        supabase.from("page_views").select("*", { count: "exact", head: true }).gte("created_at", today.toISOString()),
      ]);

      const uniqueVisitors = new Set((uniqueData || []).map((r: any) => r.visitor_id).filter(Boolean)).size;

      setViewStats({
        totalViews: totalViews || 0,
        uniqueVisitors,
        todayViews: todayViews || 0,
      });
    };

    fetchStats();
    fetchViewStats();
  }, []);

  const propertyCards = [
    { title: "Total Properties", value: stats.properties, icon: Building2, color: "text-accent" },
    { title: "Total Leads", value: stats.leads, icon: Users, color: "text-emerald-500" },
    { title: "Available", value: stats.available, icon: Eye, color: "text-blue-500" },
    { title: "Sold", value: stats.sold, icon: MessageCircle, color: "text-destructive" },
  ];

  const viewCards = [
    { title: "Total Page Views", value: viewStats.totalViews, icon: Globe, color: "text-primary" },
    { title: "Unique Visitors", value: viewStats.uniqueVisitors, icon: Users, color: "text-violet-500" },
    { title: "Today's Views", value: viewStats.todayViews, icon: TrendingUp, color: "text-amber-500" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="font-display text-xl md:text-2xl font-bold">Dashboard</h1>

      {/* Website Analytics */}
      <div>
        <h2 className="text-sm font-body font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Website Analytics</h2>
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          {viewCards.map((card) => (
            <Card key={card.title}>
              <CardHeader className="flex flex-row items-center justify-between p-3 pb-1 md:p-6 md:pb-2">
                <CardTitle className="text-[10px] md:text-sm font-body font-medium text-muted-foreground">{card.title}</CardTitle>
                <card.icon className={`h-4 w-4 md:h-5 md:w-5 ${card.color}`} />
              </CardHeader>
              <CardContent className="p-3 pt-0 md:p-6 md:pt-0">
                <p className="text-xl md:text-3xl font-display font-bold">{card.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Properties & Leads */}
      <div>
        <h2 className="text-sm font-body font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Properties & Leads</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {propertyCards.map((card) => (
            <Card key={card.title}>
              <CardHeader className="flex flex-row items-center justify-between p-3 pb-1 md:p-6 md:pb-2">
                <CardTitle className="text-[10px] md:text-sm font-body font-medium text-muted-foreground">{card.title}</CardTitle>
                <card.icon className={`h-4 w-4 md:h-5 md:w-5 ${card.color}`} />
              </CardHeader>
              <CardContent className="p-3 pt-0 md:p-6 md:pt-0">
                <p className="text-xl md:text-3xl font-display font-bold">{card.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
