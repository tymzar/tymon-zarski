import { defineRailway, github, project, service } from "railway/iac";

export default defineRailway(() => {
  const web = service("tymon-zarski", {
    source: github("tymzar/tymon-zarski", { branch: "master" }),
    build: { builder: "RAILPACK", buildCommand: "pnpm run build" },
    start: "pnpm exec next start --hostname 0.0.0.0",
    env: { RAILPACK_NODE_VERSION: "24", NEXT_TELEMETRY_DISABLED: "1" },
    healthcheck: "/",
    healthcheckTimeout: 120,
    deploy: { restartPolicyType: "ON_FAILURE", restartPolicyMaxRetries: 3 },
  });

  return project("portfolio", { resources: [web] });
});
