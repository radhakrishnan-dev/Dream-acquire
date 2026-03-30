import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, Check, MapPin } from "lucide-react";
import { toast } from "sonner";
import PropertyImageUpload from "@/components/admin/PropertyImageUpload";

interface DbProperty {
  id: string;
  title: string;
  location: string;
  type: string;
  bhk: string | null;
  sqft: number;
  price: string;
  price_value: number;
  status: string;
  badges: string[];
  image_url: string | null;
  images: string[];
  description: string | null;
  amenities: string[];
  is_approved: boolean;
  created_at: string;
}

const emptyForm = {
  title: "", location: "", type: "flat", bhk: "", sqft: 0,
  price: "", price_value: 0, status: "available", badges: [] as string[],
  description: "", amenities: "", images: [] as string[],
  map_embed_url: "",
};

const AdminProperties = () => {
  const [properties, setProperties] = useState<DbProperty[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { role } = useAuth();
  const isAdmin = role === "super_admin" || role === "admin";

  const fetchProperties = async () => {
    const { data } = await supabase.from("properties").select("*").order("created_at", { ascending: false });
    if (data) setProperties(data);
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleSave = async () => {
    const payload = {
      title: form.title, location: form.location, type: form.type,
      bhk: form.bhk || null, sqft: form.sqft, price: form.price,
      price_value: form.price_value, status: form.status, badges: form.badges,
      description: form.description,
      amenities: form.amenities.split(",").map(a => a.trim()).filter(Boolean),
      image_url: form.images[0] || null, images: form.images, is_approved: isAdmin,
      map_embed_url: form.map_embed_url || null,
    };
    if (editId) {
      const { error } = await supabase.from("properties").update(payload).eq("id", editId);
      if (error) { toast.error(error.message); return; }
      toast.success("Property updated");
    } else {
      const { error } = await supabase.from("properties").insert(payload);
      if (error) { toast.error(error.message); return; }
      toast.success("Property added");
    }
    setForm(emptyForm); setEditId(null); setOpen(false); fetchProperties();
  };

  const handleEdit = (p: DbProperty) => {
    setForm({
      title: p.title, location: p.location, type: p.type,
      bhk: p.bhk || "", sqft: p.sqft, price: p.price,
      price_value: p.price_value, status: p.status, badges: p.badges,
      description: p.description || "", amenities: p.amenities.join(", "),
      images: p.images || [],
      map_embed_url: (p as any).map_embed_url || "",
    });
    setEditId(p.id); setOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!isAdmin) { toast.error("Only admins can delete"); return; }
    await supabase.from("properties").delete().eq("id", id);
    toast.success("Deleted"); fetchProperties();
  };

  const handleApprove = async (id: string) => {
    await supabase.from("properties").update({ is_approved: true }).eq("id", id);
    toast.success("Approved"); fetchProperties();
  };

  const badgeOptions = ["own", "collab", "new-launch", "sold-out", "limited-units"];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-xl md:text-2xl font-bold">Properties</h1>
        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setForm(emptyForm); setEditId(null); } }}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /><span className="hidden sm:inline">Add Property</span><span className="sm:hidden">Add</span></Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="font-display">{editId ? "Edit" : "Add"} Property</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <Input placeholder="Location" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              <Select value={form.type} onValueChange={v => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="flat">Flat</SelectItem>
                  <SelectItem value="land">Land</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="duplex">Duplex</SelectItem>
                  <SelectItem value="individual-house">Individual House</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="BHK (e.g. 3 BHK)" value={form.bhk} onChange={e => setForm({ ...form, bhk: e.target.value })} />
              <Input type="number" placeholder="Sq.ft" value={form.sqft || ""} onChange={e => setForm({ ...form, sqft: Number(e.target.value) })} />
              <Input placeholder="Price display (e.g. ₹85 Lakhs)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
              <Input type="number" placeholder="Price value (numeric)" value={form.price_value || ""} onChange={e => setForm({ ...form, price_value: Number(e.target.value) })} />
              <Select value={form.status} onValueChange={v => setForm({ ...form, status: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                </SelectContent>
              </Select>
              <div>
                <p className="text-sm font-body text-muted-foreground mb-1">Badges</p>
                <div className="flex flex-wrap gap-2">
                  {badgeOptions.map(b => (
                    <Badge key={b} variant={form.badges.includes(b) ? "default" : "outline"} className="cursor-pointer text-xs"
                      onClick={() => setForm({ ...form, badges: form.badges.includes(b) ? form.badges.filter(x => x !== b) : [...form.badges, b] })}>{b}</Badge>
                  ))}
                </div>
              </div>
              <PropertyImageUpload images={form.images} onImagesChange={(imgs) => setForm({ ...form, images: imgs })} />
              <Textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              <Input placeholder="Amenities (comma separated)" value={form.amenities} onChange={e => setForm({ ...form, amenities: e.target.value })} />
              <div>
                <p className="text-sm font-body text-muted-foreground mb-1">Google Maps Embed URL</p>
                <Input placeholder="https://www.google.com/maps/embed?pb=..." value={form.map_embed_url} onChange={e => setForm({ ...form, map_embed_url: e.target.value })} />
                <p className="text-[10px] text-muted-foreground mt-1">Paste the iframe src URL from Google Maps → Share → Embed</p>
              </div>
              <Button onClick={handleSave} className="w-full">{editId ? "Update" : "Add"} Property</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Mobile card view */}
      <div className="md:hidden space-y-3">
        {properties.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-3">
              <div className="flex gap-3">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground flex-shrink-0">No img</div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-foreground truncate">{p.title}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3" />{p.location}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Badge variant={p.status === "sold" ? "destructive" : p.status === "upcoming" ? "secondary" : "default"} className="text-[10px] px-1.5 py-0">{p.status}</Badge>
                    <span className="text-xs text-muted-foreground capitalize">{p.type}</span>
                    <span className="text-xs font-semibold text-foreground">{p.price}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-[10px] text-muted-foreground">{p.is_approved ? "✅ Approved" : "⏳ Pending"}</span>
                    <div className="ml-auto flex gap-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEdit(p)}><Pencil className="h-3.5 w-3.5" /></Button>
                      {isAdmin && !p.is_approved && (
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleApprove(p.id)}><Check className="h-3.5 w-3.5 text-emerald-500" /></Button>
                      )}
                      {isAdmin && (
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDelete(p.id)}><Trash2 className="h-3.5 w-3.5 text-destructive" /></Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {properties.length === 0 && (
          <p className="text-center text-muted-foreground py-8 text-sm">No properties yet. Add your first property.</p>
        )}
      </div>

      {/* Desktop table view */}
      <Card className="hidden md:block">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Approved</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {properties.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    {p.image_url ? (
                      <img src={p.image_url} alt={p.title} className="w-12 h-12 rounded object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded bg-muted flex items-center justify-center text-xs text-muted-foreground">No img</div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell>{p.location}</TableCell>
                  <TableCell className="capitalize">{p.type}</TableCell>
                  <TableCell>{p.price}</TableCell>
                  <TableCell>
                    <Badge variant={p.status === "sold" ? "destructive" : p.status === "upcoming" ? "secondary" : "default"}>{p.status}</Badge>
                  </TableCell>
                  <TableCell>{p.is_approved ? "✅" : "⏳"}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(p)}><Pencil className="h-4 w-4" /></Button>
                      {isAdmin && !p.is_approved && (
                        <Button variant="ghost" size="icon" onClick={() => handleApprove(p.id)}><Check className="h-4 w-4 text-emerald-500" /></Button>
                      )}
                      {isAdmin && (
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {properties.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground py-8">No properties yet. Add your first property.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminProperties;
