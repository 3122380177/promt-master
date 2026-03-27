# 🚀 RELEASE STRATEGY

Context: CI/CD, App Stores, Rollbacks.

---

## 1. 🌐 WEB RELEASE (Continuous Delivery)

- **Frequency:** High/Daily.
- **Constraint:** Must maintain Backward Compatibility with existing APIs.
- **Safety:** Use Feature Flags for risky changes.
- **Rollback:** Instant (Revert & Redeploy).

---

## 2. 📱 MOBILE RELEASE (Store Review)

- **Mindset:** Users update slowly. Treat older versions as permanent guests.
- **Requirements:**
  - Migration scripts for Local Storage changes.
  - Backward-compatible API usage.
  - Phased Rollout plan (1% → 10% → 100%).
- **Rollback:** Hard. Requires new build submission or Server-side Feature Flag kill switch.

---

## 3. 🤝 API + CLIENT COORDINATION

### Deployment Sequence:

1. Deploy Backend (Backward Compatible).
2. Release Clients (Web/Mobile).
3. Wait for Deprecation Window.
4. Remove deprecated code in Backend.

### Timeline:

| Phase     | Duration | Action                                               |
| --------- | -------- | ---------------------------------------------------- |
| Deploy    | Day 0    | Backend with new + old endpoints                     |
| Migrate   | Week 1-2 | Clients adopt new endpoints                          |
| Deprecate | Week 3-4 | Mark old endpoints deprecated                        |
| Remove    | Week 5+  | Remove old endpoints if N-2 mobile versions migrated |

---

## 4. 🏳️ FEATURE FLAGS

- **Use for:** Risky features, A/B tests, Gradual rollouts.
- **Cleanup:** Remove flag code after 100% rollout confirmed.
- **Naming:** `ff_feature_name` (snake*case with `ff*` prefix).

---

## 5. 📋 VERSIONING STRATEGY

### Semantic Versioning (SemVer)

```
MAJOR.MINOR.PATCH[-PRERELEASE]

Examples:
- 1.0.0        → First stable release
- 1.0.1        → Patch (bug fix)
- 1.1.0        → Minor (new feature, backward compatible)
- 2.0.0        → Major (breaking changes)
- 2.0.0-beta.1 → Pre-release
```

### Mobile Build Number

```
Version Name: 1.2.3 (User-facing)
Build Number: 45    (Incremental, for Store)

iOS: CFBundleShortVersionString = "1.2.3", CFBundleVersion = "45"
Android: versionName = "1.2.3", versionCode = 45
```

---

## 6. 📱 EXPO EAS UPDATE (OTA)

### Khi nào dùng EAS Update:

- ✅ JS bundle changes (UI, logic)
- ✅ Asset changes (images, fonts)
- ❌ Native code changes (cần build mới)
- ❌ SDK version changes

### Commands:

```bash
# Preview
eas update --branch preview --message "Fix login bug"

# Production
eas update --branch production --message "v1.2.3 hotfix"
```

### Rollback:

```bash
# List recent updates
eas update:list --branch production

# Rollback to previous
eas update:rollback --branch production
```

---

## 7. 📈 RELEASE CHECKLIST

### Pre-Release:

- [ ] All tests passed (Unit, Integration, E2E)
- [ ] Code review approved
- [ ] Security audit passed (if applicable)
- [ ] Performance benchmarks acceptable
- [ ] Documentation updated

### Release:

- [ ] Update version numbers
- [ ] Create release notes/changelog
- [ ] Tag in Git (`git tag v1.2.3`)
- [ ] Build and deploy
- [ ] Verify in staging

### Post-Release:

- [ ] Monitor error tracking (Sentry)
- [ ] Monitor analytics
- [ ] Phased rollout (Mobile: 1% → 10% → 100%)
- [ ] User feedback collection
