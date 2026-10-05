import { useEffect, useState } from "react";
import { Loader2, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import type { BusinessDiscoveryRow } from "@/integrations/supabase/database.types";
import { STATUSES, STATUS_STYLES, formatDate, statusOf } from "./lead-utils";

interface Props {
  lead: BusinessDiscoveryRow | null;
  onClose: () => void;
  onUpdated: (lead: BusinessDiscoveryRow) => void;
  onDeleted: (id: string) => void;
}

function Field({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
      <p className="text-[10px] uppercase tracking-[0.18em] text-foreground/45">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{value?.trim() || "—"}</p>
    </div>
  );
}

export function LeadDrawer({ lead, onClose, onUpdated, onDeleted }: Props) {
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setNotes(lead?.notes ?? "");
    setSaved(false);
    setConfirmingDelete(false);
  }, [lead]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!lead) return null;

  const saveNotes = async () => {
    setSaving(true);
    const { data, error } = await supabase
      .from("business_discovery")
      .update({ notes })
      .eq("id", lead.id)
      .select()
      .maybeSingle();
    setSaving(false);
    if (error) {
      console.error("[CRM] notes update failed", error);
      toast.error("Couldn't save notes", { description: error.message });
      return;
    }
    setSaved(true);
    onUpdated((data as BusinessDiscoveryRow | null) ?? { ...lead, notes });
  };

  const deleteLead = async () => {
    setDeleting(true);
    const { error } = await supabase
      .from("business_discovery")
      .delete()
      .eq("id", lead.id);
    setDeleting(false);
    if (error) {
      console.error("[CRM] delete failed", error);
      toast.error("Couldn't delete lead", { description: error.message });
      return;
    }
    toast.success("Lead deleted");
    onDeleted(lead.id);
  };

  const changeStatus = async (status: string) => {
    const authResult = await supabase.auth.getUser();
    console.info("[CRM] auth.getUser() before status update", authResult);

    if (authResult.error || !authResult.data.user) {
      console.error("[CRM] status update authentication failed", authResult.error);
      toast.error("Your session has expired", { description: "Sign in again to update this lead." });
      return;
    }

    const { error } = await supabase
      .from("business_discovery")
      .update({ status })
      .eq("id", lead.id);
    if (error) {
      console.error("[CRM] status update failed", error);
      toast.error("Couldn't update status", { description: error.message });
      return;
    }
    onUpdated({ ...lead, status });
    toast.success(`Status set to ${status}`);
  };

  const current = statusOf(lead.status);

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close lead details"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-[fade-in_0.3s_ease-out_both]"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Lead details"
        className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-white/[0.08] bg-[var(--background)] shadow-[0_0_80px_-20px_#000] animate-[slide-in-right_0.45s_cubic-bezier(0.2,0.7,0.2,1)_both]"
      >
        <header className="flex items-start justify-between gap-4 border-b border-white/[0.07] p-6">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl leading-tight tracking-tight">
              {lead.full_name?.trim() || "Unnamed lead"}
            </h2>
            <p className="mt-1 text-sm text-foreground/55">
              {lead.business_name?.trim() || "—"} · {formatDate(lead.created_at)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-foreground/60 transition-colors hover:border-primary/40 hover:text-primary"
            aria-label="Close"
          >
            <X size={16} strokeWidth={1.8} aria-hidden />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-foreground/45">Status</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => changeStatus(s)}
                  className={`rounded-full border px-4 py-1.5 text-xs transition-all duration-300 hover:-translate-y-0.5 ${
                    current === s
                      ? STATUS_STYLES[s]
                      : "border-white/10 bg-white/[0.03] text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Email" value={lead.email} />
            <Field label="Phone" value={lead.phone} />
            <Field label="WhatsApp" value={lead.whatsapp} />
            <Field label="Business Type" value={lead.business_type} />
            <Field label="Has Website" value={lead.has_website} />
            <Field label="Primary Goal" value={lead.primary_goal} />
            <Field label="Timeline" value={lead.timeline} />
            <Field label="Budget" value={lead.budget} />
            <Field label="Referral Source" value={lead.referral_source} />
          </div>

          <Field label="Their story" value={lead.message} />

          <div>
            <label
              htmlFor="lead-notes"
              className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-foreground/45"
            >
              Internal notes
            </label>
            <textarea
              id="lead-notes"
              rows={6}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSaved(false);
              }}
              placeholder="Call summary, next steps, internal context…"
              className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed placeholder:text-foreground/35 transition-colors duration-300 focus:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={saveNotes}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--color-primary)] disabled:opacity-60"
              >
                {saving && <Loader2 size={14} className="animate-spin" aria-hidden />}
                {saving ? "Saving…" : "Save notes"}
              </button>
              <span aria-live="polite" className="text-xs text-foreground/50">
                {saved ? "Notes saved" : ""}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-red-300/70">Danger zone</p>
            {confirmingDelete ? (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <p className="w-full text-sm text-foreground/70">
                  Delete this lead permanently? This can't be undone.
                </p>
                <button
                  type="button"
                  onClick={deleteLead}
                  disabled={deleting}
                  className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-400 disabled:opacity-60"
                >
                  {deleting && <Loader2 size={14} className="animate-spin" aria-hidden />}
                  {deleting ? "Deleting…" : "Yes, delete"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  disabled={deleting}
                  className="rounded-full border border-white/10 px-5 py-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-red-500/30 px-5 py-2 text-sm text-red-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-400/60 hover:bg-red-500/10"
              >
                <Trash2 size={14} strokeWidth={1.8} aria-hidden /> Delete lead
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
