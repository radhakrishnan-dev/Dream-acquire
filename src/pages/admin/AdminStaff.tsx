import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, UserX, UserCheck, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface StaffMember {
  user_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  is_active: boolean;
  role: string;
}

const AdminStaff = () => {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [open, setOpen] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("staff");
  const { role } = useAuth();
  const isSuperAdmin = role === "super_admin";

  const fetchStaff = async () => {
    const { data } = await supabase.from("profiles").select("user_id, full_name, email, phone, is_active");
    if (!data) return;
    const { data: roles } = await supabase.from("user_roles").select("user_id, role");
    const roleMap = new Map(roles?.map(r => [r.user_id, r.role]) || []);
    setStaff(data.filter(p => roleMap.has(p.user_id)).map(p => ({ ...p, role: roleMap.get(p.user_id) || "staff" })));
  };

  useEffect(() => { fetchStaff(); }, []);

  const handleAddStaff = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { toast.error("Not authenticated"); return; }

      const { data, error } = await supabase.functions.invoke("manage-users", {
        body: {
          action: "create_user",
          email: newEmail,
          password: newPassword,
          full_name: newName,
          role: newRole,
        },
      });

      if (error) { toast.error(error.message); return; }
      if (data?.error) { toast.error(data.error); return; }

      toast.success("Staff member added successfully");
      setOpen(false); setNewEmail(""); setNewName(""); setNewPassword(""); setNewRole("staff");
      fetchStaff();
    } catch (err: any) {
      toast.error(err?.message || "Failed to add staff");
    }
  };

  const toggleActive = async (userId: string, currentActive: boolean) => {
    await supabase.from("profiles").update({ is_active: !currentActive }).eq("user_id", userId);
    toast.success(currentActive ? "Staff disabled" : "Staff approved & enabled");
    fetchStaff();
  };

  const pendingStaff = staff.filter(s => !s.is_active);
  const activeStaff = staff.filter(s => s.is_active);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl md:text-2xl font-bold">Staff Management</h1>
        {isSuperAdmin && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /><span className="hidden sm:inline">Add Staff</span><span className="sm:hidden">Add</span></Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-display">Add Staff Member</DialogTitle></DialogHeader>
              <div className="space-y-3">
                <Input placeholder="Full Name" value={newName} onChange={e => setNewName(e.target.value)} />
                <Input placeholder="Email" type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} />
                <Input placeholder="Password" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
                <Select value={newRole} onValueChange={setNewRole}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="staff">Staff</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="super_admin">Super Admin</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleAddStaff} className="w-full">Add Staff</Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Pending Approval */}
      {pendingStaff.length > 0 && (
        <Card className="border-amber-500/30">
          <CardHeader className="pb-2 px-3 md:px-6">
            <CardTitle className="font-display text-base md:text-lg flex items-center gap-2">
              <Clock className="h-4 w-4 md:h-5 md:w-5 text-amber-500" />
              Pending ({pendingStaff.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Mobile cards */}
            <div className="md:hidden space-y-2 p-3">
              {pendingStaff.map((s) => (
                <div key={s.user_id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-foreground truncate">{s.full_name}</p>
                    <p className="text-xs text-muted-foreground truncate">{s.email}</p>
                    <Badge variant="outline" className="capitalize text-[10px] mt-1">{s.role.replace("_", " ")}</Badge>
                  </div>
                  <Button size="sm" className="gap-1 ml-2 flex-shrink-0" onClick={() => toggleActive(s.user_id, s.is_active)}>
                    <CheckCircle className="h-3.5 w-3.5" />Approve
                  </Button>
                </div>
              ))}
            </div>
            {/* Desktop table */}
            <Table className="hidden md:table">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead><TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingStaff.map((s) => (
                  <TableRow key={s.user_id}>
                    <TableCell className="font-medium">{s.full_name}</TableCell>
                    <TableCell>{s.email}</TableCell>
                    <TableCell><Badge variant="outline" className="capitalize">{s.role.replace("_", " ")}</Badge></TableCell>
                    <TableCell>
                      <Button size="sm" className="gap-1.5" onClick={() => toggleActive(s.user_id, s.is_active)}>
                        <CheckCircle className="h-4 w-4" />Approve
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Active Staff */}
      <Card>
        <CardHeader className="pb-2 px-3 md:px-6">
          <CardTitle className="font-display text-base md:text-lg flex items-center gap-2">
            <UserCheck className="h-4 w-4 md:h-5 md:w-5 text-emerald-500" />
            Active Staff ({activeStaff.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {/* Mobile cards */}
          <div className="md:hidden space-y-2 p-3">
            {activeStaff.map((s) => (
              <div key={s.user_id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div className="min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">{s.full_name}</p>
                  <p className="text-xs text-muted-foreground truncate">{s.email}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="capitalize text-[10px]">{s.role.replace("_", " ")}</Badge>
                    <Badge variant="default" className="text-[10px]">Active</Badge>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0" onClick={() => toggleActive(s.user_id, s.is_active)}>
                  <UserX className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
            {activeStaff.length === 0 && (
              <p className="text-center text-muted-foreground py-6 text-sm">No active staff members yet.</p>
            )}
          </div>
          {/* Desktop table */}
          <Table className="hidden md:table">
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeStaff.map((s) => (
                <TableRow key={s.user_id}>
                  <TableCell className="font-medium">{s.full_name}</TableCell>
                  <TableCell>{s.email}</TableCell>
                  <TableCell><Badge variant="outline" className="capitalize">{s.role.replace("_", " ")}</Badge></TableCell>
                  <TableCell><Badge variant="default">Active</Badge></TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => toggleActive(s.user_id, s.is_active)}>
                      <UserX className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {activeStaff.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">No active staff members yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminStaff;
