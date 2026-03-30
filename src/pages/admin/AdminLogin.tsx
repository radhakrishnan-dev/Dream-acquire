import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import defaultLogo from "@/assets/logo.png";
import VerifyMFA from "@/components/admin/VerifyMFA";

const AdminLogin = () => {
  const [email, setEmail] = useState(() => localStorage.getItem("admin_remember_email") || "");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => !!localStorage.getItem("admin_remember_email"));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showMFA, setShowMFA] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { settings } = useSiteSettings();

  const logActivity = async (emailAddr: string, status: string, userId?: string) => {
    try {
      await supabase.from("login_activity").insert({
        email: emailAddr,
        login_status: status,
        user_id: userId || null,
        user_agent: navigator.userAgent,
        device_info: /mobile/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
        ip_address: null,
      });
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: signInError, session } = await signIn(email, password);
      if (signInError) {
        setError(signInError.message);
        logActivity(email, "failed");
        setLoading(false);
        return;
      }

      if (!session?.user) {
        setError("Authentication failed.");
        setLoading(false);
        return;
      }

      // Check if user has a role
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (!roleData) {
        setError("No access role assigned. Contact your administrator.");
        await supabase.auth.signOut();
        setLoading(false);
        return;
      }

      // Check if user is active
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_active")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (profile && !profile.is_active) {
        setError("Your account is pending approval. Please wait for admin approval.");
        await supabase.auth.signOut();
        setLoading(false);
        return;
      }

      if (rememberMe) {
        localStorage.setItem("admin_remember_email", email);
      } else {
        localStorage.removeItem("admin_remember_email");
      }

      logActivity(email, "success", session.user.id);
      navigate("/admin");
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (showMFA) {
    return <VerifyMFA onVerified={() => navigate("/admin")} onError={(msg) => setError(msg)} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-3 relative">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="text-sm font-medium text-muted-foreground">Signing in...</p>
          </div>
        </div>
      )}
      <Card className="w-full max-w-sm border-border bg-card shadow-elegant">
        <CardHeader className="text-center space-y-2 pb-3 pt-5 px-4">
          <img src={settings?.logo_url || defaultLogo} alt="Dream Acquire" className="h-12 w-auto mx-auto" />
          <CardTitle className="font-display text-xl">Admin / Staff Login</CardTitle>
          <p className="text-xs text-muted-foreground font-body">Dream Acquire Builders & Promoters</p>
        </CardHeader>
        <CardContent className="px-4 pb-5">
          <form onSubmit={handleSubmit} className="space-y-3">
            {error && <p className="text-xs text-destructive bg-destructive/10 p-2.5 rounded-md">{error}</p>}
            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-9 text-sm" />
            <div className="relative">
              <Input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="h-9 text-sm" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="remember" checked={rememberMe} onCheckedChange={(v) => setRememberMe(!!v)} />
              <label htmlFor="remember" className="text-xs text-muted-foreground cursor-pointer select-none">Remember me</label>
            </div>
            <Button type="submit" className="w-full h-9 text-sm" disabled={loading}>
              <Lock className="w-3.5 h-3.5 mr-1.5" />
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            <Link to="/admin/forgot-password" className="block text-center">
              <span className="text-xs text-muted-foreground hover:text-primary transition-colors">Forgot password?</span>
            </Link>
            <Link to="/" className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors pt-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLogin;
