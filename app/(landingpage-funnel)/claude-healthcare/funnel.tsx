"use client";

import CheckFunnel from "../_engine/check-funnel";
import { healthcareCheck } from "./funnel-config";

export default function HealthcareFunnel() {
  return <CheckFunnel config={healthcareCheck} />;
}
