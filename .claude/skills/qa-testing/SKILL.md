---
name: qa-testing
description: Plan and run functional, regression, device, offline, payment and accessibility tests for the app and site, and write clear bug reports. Use before releases or when verifying fixes.
---

# QA testing

## Test plan areas
- Logging: taps per set, previous-value prefill, edit/delete, offline then sync
- Food: barcode, photo estimate correction, USDA mapping
- Sauna: timer accuracy, background behavior, safety locks for flagged users
- Wearables: permission flows, disconnect/reconnect, missing data
- Payments: trial start, upgrade, restore, refund handling (sandbox)
- Safety: flagged-user restrictions, red-flag messaging, peptide module flag on/off
- Accessibility: screen reader, dynamic type, contrast
- Devices: recent iPhones/Androids, small screens, older OS versions

## Bug report
```
Title:
Steps to reproduce:
Expected / Actual:
Device / OS / app version:
Severity: blocker | major | minor
Safety-related? yes/no (yes → notify medical-director and product-manager)
```
