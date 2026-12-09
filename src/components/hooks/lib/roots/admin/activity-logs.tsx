import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, RefreshCw, ShieldCheck, Clock } from "lucide-react";
import { supabase } from "../../supabase";

export const Route = createFileRoute("/admin/activity-logs")({
  component: ActivityLogs,
});

type ActivityLog = {
  id: string;
  actor_id: string | null;
  target_user_id: string | null;
  action: string;
  old_role: string | null;
  new_role: string | null;
  old_is_blocked: boolean | null;
  new_is_blocked: boolean | null;
  created_at: string;
};

type Profile = {
  id: string;
  full_name: string | null;
};

function ActivityLogs() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [profiles, setProfiles] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadLogs() {
    setLoading(true);
    setError("");

    try {
      const { data, error: logsError } = await supabase
        .from("admin_activity_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);

      if (logsError) throw logsError;

      const activityLogs = (data ?? []) as ActivityLog[];
      setLogs(activityLogs);

      const ids = [
        ...new Set(
          activityLogs.flatMap((log) =>
            [log.actor_id, log.target_user_id].filter(
              (id): id is string => Boolean(id)
            )
          )
        ),
      ];

      if (ids.length > 0) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("id, full_name")
          .in("id", ids);

        if (profileError) throw profileError;

        const profileMap: Record<string, string> = {};

        (profileData as Profile[] | null)?.forEach((profile) => {
          profileMap[profile.id] =
            profile.full_name || "Unnamed User";
        });

        setProfiles(profileMap);
      } else {
        setProfiles({});
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load activity logs."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLogs();
  }, []);

  function getActionLabel(action: string) {
    const labels: Record<string, string> = {
      make_admin: "Made Admin",
      remove_admin: "Removed Admin",
      block_user: "Blocked User",
      unblock_user: "Unblocked User",
    };

    return labels[action] || action.replaceAll("_", " ");
  }

  function getActionColor(action: string) {
    if (action === "make_admin" || action === "unblock_user") {
      return "bg-green-500/10 text-green-600";
    }

    if (action === "block_user") {
      return "bg-red-500/10 text-red-600";
    }

    return "bg-orange-500/10 text-orange-600";
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <main className="min-h-screen bg-background p-4 sm:p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/admin/"
              className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold tracking-tight">
              Admin Activity Logs
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Track admin actions and user access changes.
            </p>
          </div>

          <button
            onClick={loadLogs}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:bg-secondary disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total Activities</p>
              <ShieldCheck className="text-muted-foreground" size={20} />
            </div>
            <p className="mt-3 text-3xl font-bold">{logs.length}</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Latest Activity</p>
              <Clock className="text-muted-foreground" size={20} />
            </div>
            <p className="mt-3 text-lg font-semibold">
              {logs.length > 0 ? formatDate(logs[0].created_at) : "No activity yet"}
            </p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border p-5">
            <h2 className="font-semibold">Recent Activity</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Showing the latest 100 recorded actions.
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-muted-foreground">
              Loading activity logs...
            </div>
          ) : error ? (
            <div className="p-6 text-center">
              <p className="text-sm text-red-500">{error}</p>
              <button
                onClick={loadLogs}
                className="mt-4 rounded-lg border border-border px-4 py-2 text-sm hover:bg-secondary"
              >
                Try Again
              </button>
            </div>
          ) : logs.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground">
              No activity has been recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/50 text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4 font-medium">Action</th>
                    <th className="px-5 py-4 font-medium">Performed By</th>
                    <th className="px-5 py-4 font-medium">Target User</th>
                    <th className="px-5 py-4 font-medium">Changes</th>
                    <th className="px-5 py-4 font-medium">Date & Time</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-secondary/30">
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getActionColor(log.action)}`}
                        >
                          {getActionLabel(log.action)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {log.actor_id
                          ? profiles[log.actor_id] || "Unknown User"
                          : "Unknown"}
                      </td>

                      <td className="px-5 py-4">
                        {log.target_user_id
                          ? profiles[log.target_user_id] || "Unknown User"
                          : "Unknown"}
                      </td>

                      <td className="px-5 py-4 text-muted-foreground">
                        <div>Role: {log.old_role || "-"} → {log.new_role || "-"}</div>
                        <div>
                          Blocked: {String(log.old_is_blocked)} →{" "}
                          {String(log.new_is_blocked)}
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                        {formatDate(log.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
