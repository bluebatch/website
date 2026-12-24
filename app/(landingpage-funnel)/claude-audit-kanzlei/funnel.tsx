"use client";

import CheckFunnel from "../_engine/check-funnel";
import { kanzleiAuditCheck } from "./funnel-config";

export default function KanzleiAuditFunnel() {
  return <CheckFunnel config={kanzleiAuditCheck} />;
}
