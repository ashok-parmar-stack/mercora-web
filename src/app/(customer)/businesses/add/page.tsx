"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, Crown } from "lucide-react";
import { CustomerSubHeader } from "@/components/layout/CustomerSubHeader";
import { Button } from "@/components/common";
import { AdminBusinessForm } from "@/features/businesses/components/admin/AdminBusinessForm";
import { createBusiness } from "@/features/businesses/api/business-api";
import { useTaxonomyStore } from "@/lib/store/taxonomy-store";
import { extractErrorMessage } from "@/lib/http/client";

export default function CustomerAddBusinessPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (payload: Record<string, unknown>) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await createBusiness(payload as any);
      useTaxonomyStore.getState().invalidateTaxonomy();
      router.push("/businesses");
    } catch (err: any) {
      setError(extractErrorMessage(err, "Failed to submit business listing."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const needsSubscription =
    typeof error === "string" && /subscription|plan|upgrade|limit/i.test(error);

  return (
    <>
      <CustomerSubHeader
        icon={<Building2 className="w-5 h-5 text-primary" />}
        title="Register Business Listing"
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        {needsSubscription && (
          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
            <div className="flex items-center gap-2 font-medium">
              <Crown className="w-4 h-4 text-primary shrink-0" />
              <span>
                An active 6-Month or 1-Year subscription is required to publish a business listing.
              </span>
            </div>
            <Button size="sm" variant="primary" asChild>
              <Link href="/pricing">View Plans &amp; Subscribe</Link>
            </Button>
          </div>
        )}

        <AdminBusinessForm
          mode="create"
          isSubmitting={isSubmitting}
          error={error}
          cancelHref="/businesses"
          onSubmit={handleSubmit}
        />
      </main>
    </>
  );
}
