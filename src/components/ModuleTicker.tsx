"use client";

import React from "react";
import { Archive, ClipboardCheck, FileSpreadsheet, QrCode, ShoppingCart, TrendingDown, UserCheck, Wrench, Hammer, Boxes } from "lucide-react";
import { IntegrationMarquee } from "./IntegrationMarquee";

const MODULES = [
  { icon: Boxes, name: "Asset register", href: "/platform/asset-register" },
  { icon: QrCode, name: "QR labels", href: "/features/qr-label-generation" },
  { icon: UserCheck, name: "Allocations", href: "/platform/allocations" },
  { icon: Wrench, name: "Preventive maintenance", href: "/platform/preventive-maintenance" },
  { icon: Hammer, name: "Repairs", href: "/platform/repairs" },
  { icon: ClipboardCheck, name: "Field audits", href: "/platform/field-audits" },
  { icon: TrendingDown, name: "Depreciation", href: "/platform/depreciation" },
  { icon: Archive, name: "Consumables", href: "/platform/consumables" },
  { icon: ShoppingCart, name: "Procurement", href: "/platform/procurement" },
  { icon: FileSpreadsheet, name: "CSV & Excel import", href: "/features/csv-excel-import" },
];

export function ModuleTicker() {
  return <IntegrationMarquee items={MODULES} label="Platform modules" />;
}
