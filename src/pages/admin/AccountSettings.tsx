import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { toast } from "sonner";

const AccountSettings = () => {
  const { user } = useAuth();
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [passLoading, setPassLoading] = useState(false);

  const handleChangeEmail = async () => {
    if (!newEmail) { toast.error("Enter a new email"); return; }
    setEmailLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await supabase.functions.invoke("manage-users", {
        body: { action: "update_email", email: newEmail },
      });
      if (res.error || res.data?.error) {
        toast.error(res.data?.error || res.error?.message || "Failed to update email");
      } else {
        toast.success("Email updated successfully!");
        setNewEmail("");
        // Refresh session
        await supabase.auth.refreshSession();
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to update email");
    }
    setEmailLoading(false);
  };

  const handleChangePassword = async () => {
    if (!newPassword || !confirmPassword) { toast.error("Fill in all password fields"); return; }
    if (newPassword !== confirmPassword) { toast.error("Passwords don't match"); return; }
    if (newPassword.length < 8) { toast.error("Password must be at least 8 characters"); return; }
    setPassLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPassLoading(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Password updated successfully");
    setNewPassword(""); setConfirmPassword("");
  };

  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="font-display text-xl md:text-2xl font-bold">Account Settings</h1>

      <Card>
        <CardHeader className="pb-2 px-4 md:px-6">
          <CardTitle className="font-display text-base md:text-lg flex items-center gap-2">
            <User className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            Current Account
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 md:px-6 space-y-3">
          <div>
            <Label className="text-xs text-muted-foreground">Email Address</Label>
            <div className="flex items-center gap-2 mt-1 p-2.5 rounded-md bg-muted border border-border">
              <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm text-foreground truncate">{user?.email || "—"}</span>
            </div>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Password</Label>
            <div className="flex items-center gap-2 mt-1 p-2.5 rounded-md bg-muted border border-border">
              <Lock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm text-muted-foreground">••••••••</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2 px-4 md:px-6">
          <CardTitle className="font-display text-base md:text-lg flex items-center gap-2">
            <Mail className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            Change Email
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 md:px-6 space-y-3">
          <div>
            <Label className="text-xs text-muted-foreground">New Email Address</Label>
            <Input className="mt-1" type="email" placeholder="new@email.com" value={newEmail} onChange={e => setNewEmail(e.target.value)} />
          </div>
          <Button onClick={handleChangeEmail} disabled={emailLoading} size="sm" className="w-full sm:w-auto">
            {emailLoading ? "Updating..." : "Update Email"}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2 px-4 md:px-6">
          <CardTitle className="font-display text-base md:text-lg flex items-center gap-2">
            <Lock className="h-4 w-4 md:h-5 md:w-5 text-primary" />
            Change Password
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 md:px-6 space-y-3">
          <div>
            <Label className="text-xs text-muted-foreground">New Password</Label>
            <div className="relative mt-1">
              <Input type={showNew ? "text" : "password"} placeholder="Min. 8 characters" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
              <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowNew(!showNew)}>
                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">Confirm New Password</Label>
            <div className="relative mt-1">
              <Input type={showConfirm ? "text" : "password"} placeholder="Re-enter password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
              <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <Button onClick={handleChangePassword} disabled={passLoading} size="sm" className="w-full sm:w-auto">
            {passLoading ? "Updating..." : "Update Password"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountSettings;
