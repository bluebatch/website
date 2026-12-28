"use client";

import CheckFunnel from "../_engine/check-funnel";
import { anwaelteCheck } from "./funnel-config";

export default function AnwaelteFunnel() {
  return <CheckFunnel config={anwaelteCheck} />;
}
