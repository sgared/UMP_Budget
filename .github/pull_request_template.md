---
name: Pull Request
about: Template for submitting pull requests to UnionApp
title: ''
labels: []
assignees: ''
---

## 📋 Summary

Brief description of what this PR does and why it's needed.

**Fixes #(issue number)** <!-- Link to the related issue -->

## 🔍 Type of Change

Please check the type of change your PR introduces:

- [ ] 🐛 Bug fix (non-breaking change which fixes an issue)
- [ ] ✨ New feature (non-breaking change which adds functionality)
- [ ] 💥 Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] 📚 Documentation update
- [ ] 🎨 Code style update (formatting, renaming)
- [ ] ♻️ Code refactoring (no functional changes, no api changes)
- [ ] ⚡ Performance improvement
- [ ] ✅ Test update
- [ ] 🔧 Build/CI configuration change
- [ ] 🗑️ Chore (updating dependencies, etc.)

## 📝 Detailed Description

### What changed?
Provide a detailed description of the changes made in this PR.

### Why was this change needed?
Explain the motivation for this change and any background context.

### How does it work?
Describe the approach taken to implement this change.

## 🧪 Testing

### Test Coverage
- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing completed

### Testing Steps
1. Step 1
2. Step 2
3. Step 3

### Test Results
- All tests pass: [ ] Yes / [ ] No
- Manual testing completed: [ ] Yes / [ ] No

## 📸 Screenshots/Videos

If applicable, add screenshots or videos to help explain your changes.

### Before
[Screenshot of the current state]

### After
[Screenshot of the new state]

## 🎯 Affected Areas

**Which areas of the application are affected by this change?**

- [ ] Web frontend (Next.js)
- [ ] Mobile app (React Native)
- [ ] API backend
- [ ] Database schema
- [ ] AI/ML features
- [ ] Documentation
- [ ] DevOps/Infrastructure
- [ ] Tests

### Specific Components/Files
List the main files or components that were modified:

- `path/to/file1.ts`
- `path/to/file2.tsx`
- `path/to/file3.js`

## 🔗 Dependencies

**Does this PR depend on any other PRs or external changes?**

- [ ] No dependencies
- [ ] Depends on PR #___
- [ ] Requires database migration
- [ ] Requires environment variable changes
- [ ] Requires external service configuration

## 📊 Performance Impact

**Does this change affect performance?**

- [ ] No performance impact
- [ ] Improves performance
- [ ] May impact performance (explain below)

**Performance considerations:**
[Describe any performance implications]

## 🔒 Security Considerations

**Does this change have security implications?**

- [ ] No security impact
- [ ] Improves security
- [ ] Introduces security considerations (explain below)

**Security notes:**
[Describe any security implications]

## 📱 Mobile Responsiveness

**If this affects the UI, has mobile responsiveness been tested?**

- [ ] N/A - No UI changes
- [ ] Tested on mobile devices
- [ ] Tested on tablets
- [ ] Tested with browser dev tools

## ♿ Accessibility

**Have accessibility considerations been addressed?**

- [ ] N/A - No UI changes
- [ ] Keyboard navigation tested
- [ ] Screen reader compatibility verified
- [ ] Color contrast checked
- [ ] ARIA labels added where needed

## 📚 Documentation

**What documentation changes are needed?**

- [ ] No documentation changes needed
- [ ] Code comments added/updated
- [ ] API documentation updated
- [ ] User guide updated
- [ ] README updated
- [ ] Architecture docs updated

## 🚀 Deployment Notes

**Any special considerations for deployment?**

- [ ] No special deployment requirements
- [ ] Database migration required
- [ ] Environment variables need updating
- [ ] External service configuration needed
- [ ] Feature flags need to be enabled

**Deployment checklist:**
- [ ] Database migrations can be safely run
- [ ] No breaking API changes (or properly versioned)
- [ ] Feature flags are properly configured

## ✅ Review Checklist

**For the author:**

- [ ] I have performed a self-review of my own code
- [ ] I have commented my code, particularly in hard-to-understand areas
- [ ] I have made corresponding changes to the documentation
- [ ] My changes generate no new warnings or errors
- [ ] I have added tests that prove my fix is effective or that my feature works
- [ ] New and existing unit tests pass locally with my changes
- [ ] Any dependent changes have been merged and published

**For reviewers:**

- [ ] Code follows the established style guide
- [ ] Code is readable and well-documented
- [ ] Tests are comprehensive and pass
- [ ] Changes are backward compatible (or breaking changes are justified)
- [ ] Performance implications have been considered
- [ ] Security implications have been considered
- [ ] Accessibility requirements have been met

## 💬 Additional Notes

Any additional information that would be helpful for reviewers.

## 📋 Post-Merge Checklist

**After merging, ensure:**

- [ ] Deployment was successful
- [ ] Feature flags are properly configured (if applicable)
- [ ] Monitoring shows no errors
- [ ] User acceptance testing completed (if applicable)
- [ ] Documentation is updated and published