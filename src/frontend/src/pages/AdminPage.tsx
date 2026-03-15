import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  Bell,
  CheckCircle,
  Loader2,
  LogOut,
  RefreshCw,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { TokenStatus } from "../backend";
import { STATIC_DEPARTMENTS } from "../data/departments";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function AdminPage() {
  const { actor, isFetching } = useActor();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const qc = useQueryClient();
  const [activeDeptId, setActiveDeptId] = useState(STATIC_DEPARTMENTS[0].id);

  const { data: isAdmin, isLoading: checkingAdmin } = useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && !!identity,
  });

  const { data: tokens, isLoading: loadingTokens } = useQuery({
    queryKey: ["tokens", activeDeptId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTokensByDepartment(BigInt(activeDeptId));
    },
    enabled: !!actor && !isFetching && isAdmin === true,
    refetchInterval: 10000,
  });

  const updateMutation = useMutation({
    mutationFn: async ({
      tokenId,
      status,
    }: { tokenId: bigint; status: TokenStatus }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateTokenStatus(tokenId, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tokens"] });
      toast.success("Status updated");
    },
    onError: () => toast.error("Failed to update status"),
  });

  const resetMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.resetDailyQueue();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tokens"] });
      toast.success("Queue reset successfully");
    },
    onError: () => toast.error("Failed to reset queue"),
  });

  const callNextMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !tokens) throw new Error("No actor");
      const waiting = tokens.filter((t) => t.status === TokenStatus.waiting);
      if (waiting.length === 0) throw new Error("No waiting tokens");
      return actor.updateTokenStatus(waiting[0].id!, TokenStatus.called);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tokens"] });
      toast.success("Next patient called!");
    },
    onError: (e: Error) => toast.error(e.message || "No waiting patients"),
  });

  const activeDept = STATIC_DEPARTMENTS.find((d) => d.id === activeDeptId)!;

  const statusBadge = (status: TokenStatus) => {
    if (status === TokenStatus.waiting)
      return (
        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
          प्रतीक्षारत
        </Badge>
      );
    if (status === TokenStatus.called)
      return (
        <Badge className="bg-blue-100 text-blue-800 border-blue-300">
          बुलाया गया
        </Badge>
      );
    return (
      <Badge className="bg-green-100 text-green-800 border-green-300">
        सेवा हो गई
      </Badge>
    );
  };

  // Not logged in
  if (!identity) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <Toaster />
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <img
              src="/assets/generated/jln-logo-transparent.dim_200x200.png"
              alt="JLN"
              className="w-14 h-14 object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            JLN Admin Panel
          </h1>
          <p className="text-muted-foreground mb-8">
            Queue management for JLN Hospital staff
          </p>
          <button
            type="button"
            onClick={login}
            disabled={loginStatus === "logging-in"}
            className="w-full bg-primary text-primary-foreground rounded-2xl py-4 text-lg font-bold flex items-center justify-center gap-3 touch-target disabled:opacity-60"
          >
            {loginStatus === "logging-in" ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : null}
            {loginStatus === "logging-in" ? "Logging in..." : "Staff Login"}
          </button>
          <a
            href="/"
            className="block mt-4 text-primary text-sm hover:underline"
          >
            ← Back to Patient Portal
          </a>
        </div>
      </div>
    );
  }

  // Checking admin
  if (checkingAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  // Not admin
  if (isAdmin === false) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <Toaster />
        <AlertTriangle className="w-16 h-16 text-destructive mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">
          Access Denied
        </h2>
        <p className="text-muted-foreground text-center mb-6">
          You don't have admin privileges for JLN Smart Assist.
        </p>
        <button
          type="button"
          onClick={clear}
          className="bg-destructive text-destructive-foreground rounded-xl px-6 py-3 font-semibold"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      {/* Admin Header */}
      <header className="bg-primary text-primary-foreground px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg">JLN Admin Panel</h1>
          <p className="text-xs opacity-80">Queue Management</p>
        </div>
        <div className="flex items-center gap-2">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button
                type="button"
                data-ocid="admin.reset_button"
                className="bg-white/20 hover:bg-white/30 rounded-lg p-2 transition-colors"
                title="Reset daily queue"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Reset Daily Queue?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will reset ALL tokens for today. This action cannot be
                  undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel data-ocid="admin.reset_cancel">
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  data-ocid="admin.reset_confirm"
                  onClick={() => resetMutation.mutate()}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  {resetMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    "Reset"
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <button
            type="button"
            onClick={clear}
            className="bg-white/20 hover:bg-white/30 rounded-lg p-2 transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Department selector */}
      <div className="px-4 py-3 bg-secondary border-b border-border overflow-x-auto">
        <div className="flex gap-2">
          {STATIC_DEPARTMENTS.slice(0, 10).map((dept) => (
            <button
              type="button"
              key={dept.id}
              onClick={() => setActiveDeptId(dept.id)}
              className={`flex-shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                activeDeptId === dept.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-white border border-border text-foreground hover:bg-accent"
              }`}
            >
              {dept.nameHi}
            </button>
          ))}
        </div>
      </div>

      {/* Active dept header */}
      <div className="px-4 py-3 bg-white border-b border-border flex items-center justify-between">
        <div>
          <h2 className="font-bold text-foreground">{activeDept.nameHi}</h2>
          <p className="text-sm text-muted-foreground">
            {activeDept.nameEn} · {activeDept.building}
          </p>
        </div>
        <button
          type="button"
          data-ocid="admin.call_next_button"
          onClick={() => callNextMutation.mutate()}
          disabled={callNextMutation.isPending}
          className="flex items-center gap-2 bg-primary text-primary-foreground rounded-xl px-4 py-2 font-semibold text-sm touch-target disabled:opacity-60 transition-all hover:bg-primary/90"
        >
          {callNextMutation.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Bell className="w-4 h-4" />
          )}
          अगला बुलाएं
        </button>
      </div>

      {/* Token list */}
      <div className="px-4 py-4 space-y-3">
        {loadingTokens ? (
          <div className="flex justify-center py-12">
            <Loader2
              className="w-8 h-8 text-primary animate-spin"
              data-ocid="admin.loading_state"
            />
          </div>
        ) : !tokens || tokens.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin.empty_state"
          >
            <p className="text-lg">No tokens yet for this department</p>
          </div>
        ) : (
          tokens.map((token, i) => (
            <div
              key={String(token.id ?? i)}
              className="jln-card p-4 flex items-start justify-between gap-3"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl font-black text-primary">
                    {token.tokenNumber}
                  </span>
                  {statusBadge(token.status)}
                </div>
                <p className="font-semibold text-foreground">
                  {token.patientName}
                </p>
                <p className="text-sm text-muted-foreground">
                  Age: {String(token.patientAge)}
                  {token.patientPhone && ` · ${token.patientPhone}`}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {token.status === TokenStatus.waiting && (
                  <button
                    type="button"
                    onClick={() =>
                      updateMutation.mutate({
                        tokenId: token.id!,
                        status: TokenStatus.called,
                      })
                    }
                    disabled={updateMutation.isPending}
                    className="flex items-center gap-1 bg-blue-500 text-white rounded-lg px-3 py-1.5 text-xs font-bold touch-target disabled:opacity-50"
                  >
                    <Bell className="w-3 h-3" /> बुलाएं
                  </button>
                )}
                {(token.status === TokenStatus.waiting ||
                  token.status === TokenStatus.called) && (
                  <button
                    type="button"
                    onClick={() =>
                      updateMutation.mutate({
                        tokenId: token.id!,
                        status: TokenStatus.served,
                      })
                    }
                    disabled={updateMutation.isPending}
                    className="flex items-center gap-1 bg-primary text-primary-foreground rounded-lg px-3 py-1.5 text-xs font-bold touch-target disabled:opacity-50"
                  >
                    <CheckCircle className="w-3 h-3" /> सेवा हो गई
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
