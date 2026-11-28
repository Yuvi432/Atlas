export {};

declare global {
  // Custom claims added to the Clerk session token (instance config
  // `session.claims`). `org_name` lets server code show the organization
  // without asking Clerk at runtime.
  interface CustomJwtSessionClaims {
    org_name?: string;
  }
}
