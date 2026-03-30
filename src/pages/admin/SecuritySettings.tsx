import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, Activity, RefreshCw, Search, Loader2, CheckCircle, XCircle, ShieldCheck, ShieldOff } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import EnrollMFA from "@/components/admin/EnrollMFA";

interface LoginActivity {
  id: string;
  email: string;
  login_status: string;
  ip_address: string | null;
  user_agent: string | null;
  device_info: string | null;
  created_at: string;
}

const parseDevice = (ua: string | null): string => {
  if (!ua) return "Unknown";
  if (/mobile/i.test(ua)) return "Mobile";
  if (/tablet/i.test(ua)) return "Tablet";
  return "Desktop";
};

const parseBrowser = (ua: string | null): string => {
  if (!ua) return "Unknown";
  if (/chrome/i.test(ua) && !/edg/i.test(ua)) return "Chrome";
  if (/firefox/i.test(ua)) return "Firefox";
  if (/safari/i.test(ua) && !/chrome/i.test(ua)) return "Safari";
  if (/edg/i.test(ua)) return "Edge";
  return "Other";
};

const SecuritySettings = () => {
  const [logs, setLogs] = useState<LoginActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [mfaLoading, setMfaLoading] = useState(true);
  const [showEnroll, setShowEnroll] = useState(false);

  const fetchLogs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("login_activity")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100);
    if (!error && data) setLogs(data as LoginActivity[]);
    setLoading(false);
  };

  const checkMFA = async () => {
    setMfaLoading(true);
    const { data } = await supabase.auth.mfa.listFactors();
    const verified = data?.totp?.filter((f) => f.status === "verified") ?? [];
    setMfaEnabled(verified.length > 0);
    setMfaLoading(false);
  };

  useEffect(() => {
    fetchLogs();
    checkMFA();
  }, []);

  const handleDisableMFA = async () => {
    const { data } = await supabase.auth.mfa.listFactors();
    const totp = data?.totp?.[0];
    if (totp) {
      const { error } = await supabase.auth.mfa.unenroll({ factorId: totp.id });
      if (error) {
        toast.error(error.message);
      } else {
        toast.success("2FA has been disabled");
        setMfaEnabled(false);
      }
    }
  };

  const filtered = logs.filter(
    (l) => l.email.toLowerCase().includes(search.toLowerCase()) ||
           l.login_status.toLowerCase().includes(search.toLowerCase())
  );

  const totalSuccess = logs.filter((l) => l.login_status === "success").length;
  const totalFailed = logs.filter((l) => l.login_status === "failed").length;

  if (showEnroll) {
    return (
      <div className="space-y-4">
        <div>
          <h1 className="text-xl md:text-2xl font-display font-bold">Enable 2FA</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Set up 2FA using your authenticator app.</p>
        </div>
        <EnrollMFA
          onEnrolled={() => { setShowEnroll(false); setMfaEnabled(true); }}
          onCancelled={() => setShowEnroll(false)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl md:text-2xl font-display font-bold">Security Settings</h1>
        <p className="text-xs md:text-sm text-muted-foreground">Monitor login activity and manage security.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        <Card>
          <CardContent className="flex items-center gap-2 p-3 md:pt-6 md:p-6">
            <Shield className="h-5 w-5 md:h-8 md:w-8 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-lg md:text-2xl font-bold">{logs.length}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Total Attempts</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-2 p-3 md:pt-6 md:p-6">
            <CheckCircle className="h-5 w-5 md:h-8 md:w-8 text-green-600 shrink-0" />
            <div className="min-w-0">
              <p className="text-lg md:text-2xl font-bold">{totalSuccess}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Successful</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-2 p-3 md:pt-6 md:p-6">
            <XCircle className="h-5 w-5 md:h-8 md:w-8 text-destructive shrink-0" />
            <div className="min-w-0">
              <p className="text-lg md:text-2xl font-bold">{totalFailed}</p>
              <p className="text-[10px] md:text-xs text-muted-foreground truncate">Failed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Features */}
      <Card>
        <CardHeader className="p-3 md:p-6">
          <CardTitle className="flex items-center gap-2 text-sm md:text-base">
            <Shield className="h-4 w-4 md:h-5 md:w-5" />Security Features
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-0 md:p-6 md:pt-0">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
            {[
              { title: "Secure Auth", desc: "Email & password login", active: true },
              { title: "RBAC", desc: "Role-based access control", active: true },
              { title: "Activity Logging", desc: "All logins recorded", active: true },
            ].map((feat) => (
              <div key={feat.title} className="flex items-center justify-between p-2 md:p-3 rounded-lg border bg-muted/20">
                <div className="min-w-0">
                  <p className="font-medium text-xs md:text-sm truncate">{feat.title}</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground truncate">{feat.desc}</p>
                </div>
                <Badge variant="default" className="bg-green-600 text-[10px] md:text-xs shrink-0 ml-2">Active</Badge>
              </div>
            ))}
            {/* 2FA */}
            <div className="flex items-center justify-between p-2 md:p-3 rounded-lg border bg-muted/20">
              <div className="min-w-0">
                <p className="font-medium text-xs md:text-sm">2FA (TOTP)</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">
                  {mfaLoading ? "Checking..." : mfaEnabled ? "Enabled" : "Add extra security"}
                </p>
              </div>
              {mfaLoading ? (
                <Loader2 className="h-4 w-4 animate-spin shrink-0" />
              ) : mfaEnabled ? (
                <div className="flex items-center gap-1 shrink-0 ml-2">
                  <Badge variant="default" className="bg-green-600 text-[10px] md:text-xs">Active</Badge>
                  <Button variant="ghost" size="sm" onClick={handleDisableMFA} className="text-destructive hover:text-destructive h-7 w-7 p-0">
                    <ShieldOff className="h-3.5 w-3.5" />
                  </Button>
                </div>
              ) : (
                <Button size="sm" onClick={() => setShowEnroll(true)} className="gap-1 text-xs h-7 shrink-0 ml-2">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Enable
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Login Activity */}
      <Card>
        <CardHeader className="p-3 md:p-6">
          <div className="flex flex-col gap-2">
            <CardTitle className="flex items-center gap-2 text-sm md:text-base">
              <Activity className="h-4 w-4 md:h-5 md:w-5" />Login Activity
            </CardTitle>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-2 top-2 h-3.5 w-3.5 md:h-4 md:w-4 text-muted-foreground" />
                <Input
                  placeholder="Search…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-7 md:pl-9 h-8 md:h-9 text-xs md:text-sm"
                />
              </div>
              <Button variant="outline" size="icon" onClick={fetchLogs} className="h-8 w-8 md:h-9 md:w-9 shrink-0">
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-3 pt-0 md:p-6 md:pt-0">
          {loading ? (
            <div className="flex justify-center py-6"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>
          ) : filtered.length === 0 ? (
            <p className="text-center text-xs md:text-sm text-muted-foreground py-6">No login activity found.</p>
          ) : (
            <div className="overflow-x-auto -mx-3 md:mx-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-[10px] md:text-xs">Date</TableHead>
                    <TableHead className="text-[10px] md:text-xs">Email</TableHead>
                    <TableHead className="text-[10px] md:text-xs">Status</TableHead>
                    <TableHead className="text-[10px] md:text-xs hidden sm:table-cell">Device</TableHead>
                    <TableHead className="text-[10px] md:text-xs hidden md:table-cell">Browser</TableHead>
                    <TableHead className="text-[10px] md:text-xs hidden lg:table-cell">IP</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="whitespace-nowrap text-[10px] md:text-xs py-2">
                        {format(new Date(log.created_at), "dd MMM, hh:mm a")}
                      </TableCell>
                      <TableCell className="text-[10px] md:text-xs py-2 max-w-[100px] truncate">{log.email}</TableCell>
                      <TableCell className="py-2">
                        <Badge
                          variant={log.login_status === "success" ? "default" : "destructive"}
                          className={`text-[9px] md:text-xs ${log.login_status === "success" ? "bg-green-600" : ""}`}
                        >
                          {log.login_status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-[10px] md:text-xs py-2 hidden sm:table-cell">{parseDevice(log.user_agent)}</TableCell>
                      <TableCell className="text-[10px] md:text-xs py-2 hidden md:table-cell">{parseBrowser(log.user_agent)}</TableCell>
                      <TableCell className="text-[10px] md:text-xs py-2 font-mono hidden lg:table-cell">{log.ip_address || "N/A"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SecuritySettings;
