import { beforeEach, describe, expect, it } from "vitest";
import { clearClientSession } from "./session";

// setupTests.ts replaces localStorage with no-op stubs; back them with a map here.
function backLocalStorage(): Map<string, string> {
    const data = new Map<string, string>();
    const ls = window.localStorage as unknown as Record<string, unknown>;
    ls.getItem = (k: string) => data.get(k) ?? null;
    ls.setItem = (k: string, v: string) => { data.set(k, String(v)); };
    ls.removeItem = (k: string) => { data.delete(k); };
    ls.clear = () => data.clear();
    ls.key = (i: number) => [...data.keys()][i] ?? null;
    Object.defineProperty(ls, "length", { configurable: true, get: () => data.size });
    return data;
}

// Everything a signed-in person leaves in this browser is gone after sign-out,
// except the remembered-device marker and preferences that describe no workspace.
const SIGNED_IN: Record<string, string> = {
    access_token: "a", access_token_expires_at: "2099-01-01T00:00:00Z",
    refresh_token: "r", refresh_token_expires_at: "2099-01-01T00:00:00Z",
    auth_token: "{}",
    sso_binding: "b",
    "michaelmail-storage": JSON.stringify({ state: { currentOrganization: { id: "org" } }, version: 1 }),
    'michaelmail-reply-draft:["u","o","t","m","reply"]': "{}",
    "michaelmail.sendingDomains.redirectRescue": "acme.com,acme.io",
    "michaelmail.sendingDomains.setupNudge": "acme.com",
    "michaelmail.compose.seedPick": '["seed-1"]',
    "remie.tips.u.o": "{}",
    "michaelmail:view:u:o:contacts": "{}",
    "michaelmail:signin-migration-later:o": "1",
};
const KEPT: Record<string, string> = {
    "michaelmail-trusted-devices": '{"person@example.com":"device"}',
    theme: "dark",
    "michaelmail:passkey-nudge-dismissed": "1",
};

describe("clearClientSession", () => {
    let local: Map<string, string>;
    beforeEach(() => {
        local = backLocalStorage();
        sessionStorage.clear();
        for (const [k, v] of Object.entries({ ...SIGNED_IN, ...KEPT })) localStorage.setItem(k, v);
        sessionStorage.setItem("sso_binding", "b");
        sessionStorage.setItem("michaelmail:browse:v1:x", "{}");
        sessionStorage.setItem("michaelmail:mailbox-tag:x", "t");
    });

    it("leaves only the remembered-device marker and workspace-free preferences", () => {
        clearClientSession();
        expect([...local.keys()].sort()).toEqual(Object.keys(KEPT).sort());
        expect(Object.keys(sessionStorage)).toEqual([]);
    });
});
