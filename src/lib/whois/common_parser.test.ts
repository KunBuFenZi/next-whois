import { describe, it, expect } from "vitest";
import { normalizeBlockWhois } from "@/lib/whois/common_parser";

// Response format of whois.nic.ch / whois.nic.li (SWITCH)
const SWITCH_RAW = `This information is subject to an Acceptable Use Policy.
See https://www.nic.ch/terms/aup/


Domain name:
cuda.li

Registrar:
netcup GmbH

Emmy-Noether-Straße 10
DE-76131 Karlsruhe
Germany

First registration date:
2013-12-26

DNSSEC:N

Name servers:
elly.ns.cloudflare.com
maxim.ns.cloudflare.com
`;

describe("normalizeBlockWhois", () => {
  const normalized = normalizeBlockWhois(SWITCH_RAW);

  it("attaches the value line to its header", () => {
    expect(normalized).toContain("Domain name: cuda.li");
    expect(normalized).toContain("Registrar: netcup GmbH");
    expect(normalized).toContain("First registration date: 2013-12-26");
  });

  it("attaches every line for multi-value keys", () => {
    expect(normalized).toContain("Name servers: elly.ns.cloudflare.com");
    expect(normalized).toContain("Name servers: maxim.ns.cloudflare.com");
  });

  it("drops the bare header once values are attached", () => {
    expect(normalized).not.toMatch(/^Name servers:$/m);
    expect(normalized).not.toMatch(/^Domain name:$/m);
  });

  it("keeps only the first line for single-value keys", () => {
    expect(normalized).not.toContain("Registrar: Emmy-Noether-Straße 10");
    expect(normalized).not.toContain("Registrar: Germany");
  });

  it("leaves inline key: value lines alone", () => {
    expect(normalized).toContain("DNSSEC:N");
    const inline = "Domain Name: EXAMPLE.COM\nRegistrar: Example Inc.";
    expect(normalizeBlockWhois(inline)).toBe(inline);
  });

  it("does not swallow nested key: value lines (Nominet .uk)", () => {
    const uk = `Relevant dates:
        Registered on: 26-Aug-1996
        Expiry date:  26-Aug-2026`;
    expect(normalizeBlockWhois(uk)).toBe(uk);
  });
});
