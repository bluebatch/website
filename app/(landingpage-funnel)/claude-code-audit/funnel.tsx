"use client";

import CheckFunnel from "../_engine/check-funnel";
import { claudeCodeAuditCheck } from "./funnel-config";

export default function ClaudeCodeAuditFunnel() {
  return <CheckFunnel config={claudeCodeAuditCheck} />;
}
