"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Download, Loader2, ShieldCheck, ShieldOff } from "lucide-react";
import { gamification, privacy, progress, sessions } from "@/lib/api/services";
import { ApiError } from "@/lib/api/client";
import type { VoiceConsent } from "@/lib/api/types";
import { useUser } from "@/components/user-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * VAL-01 y VAL-02 (H-06): en las entrevistas nadie encontró dónde ver o
 * descargar sus datos. Esta página reúne lo que ya existe: exportar lo que
 * Talki guarda del estudiante y retirar el consentimiento de voz.
 */
export default function PrivacyPage() {
  const user = useUser();
  const [consents, setConsents] = useState<VoiceConsent[] | null>(null);
  const [exporting, setExporting] = useState(false);
  const [withdrawing, setWithdrawing] = useState<string | null>(null);

  const loadConsents = useCallback(() => {
    privacy
      .consents()
      .then(setConsents)
      .catch(() => setConsents([]));
  }, []);

  useEffect(() => {
    loadConsents();
  }, [loadConsents]);

  async function handleExport() {
    setExporting(true);
    try {
      const list = await sessions.list(user.userId);
      const withFeedback = await Promise.all(
        list.map(async (s) => ({
          ...s,
          feedbacks: await sessions.listFeedbacks(s.id).catch(() => []),
        })),
      );
      const [dash, streaks, consentHistory] = await Promise.allSettled([
        progress.dashboard(),
        gamification.streaks(),
        privacy.consents(),
      ]);
      const data = {
        exportedAt: new Date().toISOString(),
        account: { userId: user.userId, email: user.email },
        sessions: withFeedback,
        progress: dash.status === "fulfilled" ? dash.value : null,
        streaks: streaks.status === "fulfilled" ? streaks.value : null,
        voiceConsents: consentHistory.status === "fulfilled" ? consentHistory.value : [],
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `talki-mis-datos-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Descargaste tus datos");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "No se pudieron exportar tus datos");
    } finally {
      setExporting(false);
    }
  }

  async function handleWithdraw(consentId: string) {
    const ok = window.confirm(
      "Si retiras el consentimiento, Talki deja de procesar tu voz y no podrás practicar hasta aceptarlo de nuevo. ¿Continuar?",
    );
    if (!ok) return;
    setWithdrawing(consentId);
    try {
      await privacy.withdrawConsent(consentId);
      toast.success("Consentimiento retirado");
      loadConsents();
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "No se pudo retirar el consentimiento");
    } finally {
      setWithdrawing(null);
    }
  }

  const active = consents?.filter((c) => !c.withdrawnAt) ?? [];

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Mis datos y privacidad</h1>
        <p className="text-muted-foreground">
          Descarga lo que Talki guarda de ti y decide si sigues autorizando el uso de tu voz.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Download className="size-4" /> Exportar mis datos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p className="text-muted-foreground">
            Un archivo JSON con tu cuenta, tus sesiones con su feedback, tu progreso, tu racha y
            tu historial de consentimientos.
          </p>
          <button
            type="button"
            onClick={handleExport}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {exporting ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
            Descargar mis datos
          </button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="size-4" /> Consentimiento de voz
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          {consents === null ? (
            <Skeleton className="h-6 w-60" />
          ) : active.length === 0 ? (
            <p className="text-muted-foreground">
              No tienes un consentimiento de voz activo. Se te pedirá al iniciar una práctica.
            </p>
          ) : (
            active.map((c) => (
              <div
                key={c.consentId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div>
                  <p className="font-medium">Política {c.policyVersion}</p>
                  <p className="text-xs text-muted-foreground">
                    Aceptado el {new Date(c.acceptedAt).toLocaleDateString("es-PE")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleWithdraw(c.consentId)}
                  disabled={withdrawing === c.consentId}
                  className="inline-flex items-center gap-2 rounded-lg border border-destructive/40 px-3 py-1.5 text-sm text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                >
                  {withdrawing === c.consentId ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ShieldOff className="size-4" />
                  )}
                  Retirar consentimiento
                </button>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Eliminar mi cuenta</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          La eliminación completa de la cuenta y de las grabaciones en todos los servicios aún
          no está disponible en esta versión. Mientras tanto puedes descargar tus datos y retirar
          el consentimiento de voz.
        </CardContent>
      </Card>
    </div>
  );
}
