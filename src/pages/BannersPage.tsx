import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import BannerModal from "@/components/BannerModal";

interface App {
  id: string;
  name: string;
}

interface Banner {
  id: string;
  app_id: string;
  image_url: string;
  link_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
}

const BannersPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [apps, setApps] = useState<App[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [appsRes, bannersRes] = await Promise.all([
      supabase.from("apps").select("id, name").order("created_at", { ascending: false }),
      supabase.from("banners").select("*").order("sort_order", { ascending: true }),
    ]);
    if (!appsRes.error) setApps(appsRes.data || []);
    if (!bannersRes.error) setBanners(bannersRes.data || []);
    setLoading(false);
  };

  const deleteBanner = async (id: string) => {
    const { error } = await supabase.from("banners").delete().eq("id", id);
    if (error) {
      toast({ title: "Erro ao excluir", description: error.message, variant: "destructive" });
    } else {
      setBanners((prev) => prev.filter((b) => b.id !== id));
      toast({ title: "Banner excluído" });
    }
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-4 px-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/admin/dashboard")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-extrabold text-foreground truncate">Banners</h1>
            <p className="text-xs text-muted-foreground">Gerencie os banners dos seus aplicativos.</p>
          </div>
          <Button
            variant="hero"
            size="sm"
            className="gap-1.5"
            onClick={() => {
              setEditingBanner(null);
              setModalOpen(true);
            }}
          >
            <Plus className="h-4 w-4" /> Novo Banner
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4 sm:p-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : banners.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-muted p-8 text-center">
            <ImageIcon className="h-10 w-10 mx-auto text-muted-foreground/50" />
            <p className="mt-2 text-sm text-muted-foreground">Nenhum banner criado ainda.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {banners.map((banner) => {
              const appName = apps.find((a) => a.id === banner.app_id)?.name || "App";
              return (
                <div key={banner.id} className="group rounded-xl border bg-card overflow-hidden shadow-sm hover:shadow-md transition-all">
                  <div className="relative h-32 bg-muted">
                    <img src={banner.image_url} alt="Banner" className="w-full h-full object-cover" />
                    <div className={`absolute top-2 right-2 rounded-full px-2 py-0.5 text-xs font-semibold ${banner.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {banner.is_active ? "Ativo" : "Inativo"}
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-medium text-muted-foreground">App: {appName}</span>
                        {banner.link_url && (
                          <p className="text-xs text-primary truncate max-w-[180px]">{banner.link_url}</p>
                        )}
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => {
                            setEditingBanner(banner);
                            setModalOpen(true);
                          }}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => deleteBanner(banner.id)}
                          className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {user && (
        <BannerModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          apps={apps}
          userId={user.id}
          onBannerSaved={fetchData}
          existingBanner={editingBanner}
        />
      )}
    </div>
  );
};

export default BannersPage;
