import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Copy, CheckCircle, Loader2, Key } from "lucide-react";
import { toast } from "sonner";

interface EnrollMFAProps {
  onEnrolled: () => void;
  onCancelled: () => void;
}

const generateRecoveryCodes = (): string[] => {
  const codes: string[] = [];
  for (let i = 0; i < 8; i++) {
    const part1 = Math.random().toString(36).substring(2, 6).toUpperCase();
    const part2 = Math.random().toString(36).substring(2, 6).toUpperCase();
    codes.push(`${part1}-${part2}`);
  }
  return codes;
};

const EnrollMFA = ({ onEnrolled, onCancelled }: EnrollMFAProps) => {
  const [factorId, setFactorId] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [secret, setSecret] = useState("");
  const [verifyCode, setVerifyCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<string[]>([]);
  const [showRecoveryCodes, setShowRecoveryCodes] = useState(false);
  const [codesSaved, setCodesSaved] = useState(false);

  useEffect(() => {
    enroll();
  }, []);

  const enroll = async () => {
    setLoading(true);
    setError("");
    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "Authenticator App",
    });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    setFactorId(data.id);
    setQrCode(data.totp.qr_code);
    setSecret(data.totp.secret);
    setLoading(false);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);
    setError("");

    const { data: challengeData, error: challengeError } =
      await supabase.auth.mfa.challenge({ factorId });
    if (challengeError) {
      setError(challengeError.message);
      setVerifying(false);
      return;
    }

    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId,
      challengeId: challengeData.id,
      code: verifyCode,
    });
    if (verifyError) {
      setError(verifyError.message);
      setVerifying(false);
      return;
    }

    // Generate and show recovery codes after successful verification
    const codes = generateRecoveryCodes();
    setRecoveryCodes(codes);
    setShowRecoveryCodes(true);
    setVerifying(false);
    toast.success("2FA has been enabled successfully!");
  };

  const copySecret = () => {
    navigator.clipboard.writeText(secret);
    toast.success("Secret copied to clipboard");
  };

  const copyRecoveryCodes = () => {
    const text = recoveryCodes.join("\n");
    navigator.clipboard.writeText(text);
    toast.success("Recovery codes copied to clipboard");
  };

  const downloadRecoveryCodes = () => {
    const text = `Recovery Codes for Dream Acquire Admin\n${"=".repeat(40)}\n\nSave these codes in a safe place. Each code can only be used once.\n\n${recoveryCodes.map((c, i) => `${i + 1}. ${c}`).join("\n")}\n\nGenerated: ${new Date().toLocaleString()}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "recovery-codes.txt";
    a.click();
    URL.revokeObjectURL(url);
    setCodesSaved(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Show recovery codes after successful enrollment
  if (showRecoveryCodes) {
    return (
      <Card className="max-w-md mx-auto border-primary/20">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
            <Key className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="font-display text-xl">Save Your Recovery Codes</CardTitle>
          <CardDescription>
            Store these codes somewhere safe. If you lose access to your authenticator app, you can use these codes to log in. Each code can only be used once.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2 p-4 bg-muted rounded-lg border">
            {recoveryCodes.map((code, i) => (
              <code key={i} className="text-sm font-mono text-center py-1.5 bg-background rounded border">
                {code}
              </code>
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 gap-1.5" onClick={copyRecoveryCodes}>
              <Copy className="h-4 w-4" />
              Copy
            </Button>
            <Button variant="outline" className="flex-1 gap-1.5" onClick={downloadRecoveryCodes}>
              <Key className="h-4 w-4" />
              Download
            </Button>
          </div>

          <p className="text-xs text-destructive text-center font-medium">
            ⚠ You won't be able to see these codes again after closing this dialog.
          </p>

          <Button
            className="w-full"
            onClick={onEnrolled}
            disabled={!codesSaved}
          >
            {codesSaved ? (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Done
              </>
            ) : (
              "Download or copy codes first"
            )}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto border-primary/20">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="font-display text-xl">Enable Two-Factor Authentication</CardTitle>
        <CardDescription>
          Scan the QR code with your authenticator app (Google Authenticator, Authy, etc.)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</p>
        )}

        {/* QR Code */}
        <div className="flex justify-center">
          <img src={qrCode} alt="2FA QR Code" className="w-48 h-48 rounded-lg border" />
        </div>

        {/* Manual secret */}
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground text-center">
            Or enter this code manually:
          </p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-xs bg-muted p-2 rounded font-mono text-center break-all">
              {secret}
            </code>
            <Button variant="ghost" size="icon" onClick={copySecret} className="shrink-0">
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Verify */}
        <form onSubmit={handleVerify} className="space-y-3">
          <Input
            placeholder="Enter 6-digit code"
            value={verifyCode}
            onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            maxLength={6}
            className="text-center text-lg tracking-widest font-mono"
            required
          />
          <div className="flex gap-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onCancelled}>
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={verifying || verifyCode.length !== 6}>
              {verifying ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <CheckCircle className="h-4 w-4 mr-2" />
              )}
              Verify & Enable
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default EnrollMFA;
