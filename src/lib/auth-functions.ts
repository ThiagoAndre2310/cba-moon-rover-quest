import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

import { getAdminSession, hasPermission } from "../server/auth";

export const getCurrentAdmin = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const identity = await getAdminSession(getRequest());
    if (!hasPermission(identity, "panel.access")) return null;
    return identity;
  } catch (error) {
    console.error("No se pudo verificar el acceso administrativo", error);
    return null;
  }
});
