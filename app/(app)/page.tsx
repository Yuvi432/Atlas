import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

// The organization's workspace. Everyone lands here after signing in.
export default function WorkspacePage() {
  return (
    <Suspense>
      <CurrentOrganization />
    </Suspense>
  );
}

// Read from the session token during server rendering: no call to Clerk, and
// it's in the streamed HTML rather than filled in after hydration.
async function CurrentOrganization() {
  const { orgId, sessionClaims } = await auth();

  if (!orgId) {
    return <p className="p-3 text-ink-muted">No active organization.</p>;
  }

  return (
    <div className="p-3">
      <h1 className="text-sm font-medium">
        {sessionClaims?.org_name ?? "Untitled organization"}
      </h1>
      <p className="font-mono text-xs text-ink-muted">{orgId}</p>
    </div>
  );
}
