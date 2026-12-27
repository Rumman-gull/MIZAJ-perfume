"use client";

import { useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import { useMizajStore } from "@/store/mizaj-store";

export default function AccountSync() {
  const syncAuthenticatedAccount = useMizajStore((state) => state.syncAuthenticatedAccount);
  const synchronizedUser = useRef<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    const synchronize = async () => {
      if (!useMizajStore.persist.hasHydrated()) {
        await new Promise((resolve) => window.setTimeout(resolve, 50));
      }
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user.id ?? null;
      if (!active || synchronizedUser.current === userId) return;
      synchronizedUser.current = userId;
      if (userId) await syncAuthenticatedAccount();
    };

    void synchronize();
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "TOKEN_REFRESHED") return;
      const userId = session?.user.id ?? null;
      if (synchronizedUser.current === userId) return;
      synchronizedUser.current = userId;
      if (userId) void syncAuthenticatedAccount();
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [syncAuthenticatedAccount]);

  return null;
}
