# 🐛 FinStack Workshop - Bug Repository

## 📋 Overview
This document catalogs all intentional bugs in the FinStack Workshop application, organized by type, severity, and location. These bugs are designed for BrowserStack workshop participants to discover and document.

**Total Bugs Identified:** 25+  
**Last Updated:** December 2024

---

## 🏷️ Bug Categories

### 1. **Accessibility Violations (WCAG 2.1 AA)**
### 2. **Cross-Browser Compatibility Issues**
### 3. **Performance Problems**
### 4. **Visual & Layout Bugs**
### 5. **Functional Bugs**
### 6. **Form Validation Issues**

---

## 🔍 Detailed Bug List

### **ACCESSIBILITY VIOLATIONS (WCAG 2.1 AA)**

| Bug ID | Type | Description | URL | Severity | WCAG Criteria |
|--------|------|-------------|-----|----------|---------------|
| **A01** | Accessibility | Missing language attribute in HTML | `/` (Home) | High | WCAG 3.1.1 |
| **A02** | Accessibility | Missing alt text on company logo | `/dashboard` | High | WCAG 1.1.1 |
| **A03** | Accessibility | No visible label for password field | `/login` | High | WCAG 1.3.1 |
| **A04** | Accessibility | Missing aria-describedby on error messages | `/login` | Medium | WCAG 1.3.1 |
| **A05** | Accessibility | Poor color contrast on dashboard cards | `/dashboard` | High | WCAG 1.4.3 |
| **A06** | Accessibility | Incorrect heading hierarchy | `/profile` | Medium | WCAG 1.3.1 |
| **A07** | Accessibility | Missing skip navigation link | All pages | Medium | WCAG 2.4.1 |
| **A08** | Accessibility | Keyboard focus order issues | `/investments` | Medium | WCAG 2.4.3 |
| **A09** | Accessibility | Missing form role | `/loans` | Medium | WCAG 4.1.2 |
| **A10** | Accessibility | Screen reader heading issues | `/profile` | Medium | WCAG 1.3.1 |

### **CROSS-BROWSER COMPATIBILITY ISSUES**

| Bug ID | Type | Description | URL | Affected Browser | Severity |
|--------|------|-------------|-----|-----------------|----------|
| **B01** | Cross-Browser | "Learn More" button doesn't work | `/` (Home) | Firefox | High |
| **B02** | Cross-Browser | Table header misalignment | `/investments` | Safari | Medium |
| **B03** | Cross-Browser | Sort functionality broken | `/investments` | Firefox | High |
| **B04** | Cross-Browser | Infinite loading loop on API calls | All pages | Edge | High |
| **B05** | Cross-Browser | Export button disabled (CSS vendor prefix) | `/dashboard` | Edge | Medium |
| **B06** | Cross-Browser | Rebalance button fails | `/investments` | Firefox | High |
| **B07** | Cross-Browser | Broken logo image | All pages | Chrome | Low |

### **PERFORMANCE PROBLEMS**

| Bug ID | Type | Description | URL | Impact | Severity |
|--------|------|-------------|-----|--------|----------|
| **P01** | Performance | High CPU usage on chart hover | `/dashboard` | CPU spikes | High |
| **P02** | Performance | Infinite CSS animations in background | All pages | Memory drain | Medium |
| **P03** | Performance | Unoptimized chart re-renders | `/dashboard` | CPU usage | High |
| **P04** | Performance | State sync delays (1-second) | `/dashboard`, `/loans` | UX impact | Medium |

### **VISUAL & LAYOUT BUGS**

| Bug ID | Type | Description | URL | Screen Size | Severity |
|--------|------|-------------|-----|-------------|----------|
| **V01** | Layout | Banner text overlaps navbar | `/` (Home) | Small screens | Medium |
| **V02** | Layout | Overlapping text visible on Chrome | `/` (Home) | Desktop | Low |
| **V03** | Layout | Logout button positioned off-screen | `/profile` | 1024x768 | Medium |
| **V04** | Layout | Form labels misaligned | `/investments`, `/loans` | Chrome desktop | Low |
| **V05** | Layout | Table headers misaligned after rebalance | `/investments` | All browsers | Medium |
| **V06** | Layout | Button misaligned on Chrome desktop | `/` (Home) | Chrome | Low |

### **FUNCTIONAL BUGS**

| Bug ID | Type | Description | URL | Impact | Severity |
|--------|------|-------------|-----|--------|----------|
| **F01** | Functional | No form validation - accepts invalid data | `/loans` | Data integrity | High |
| **F02** | Functional | ROI/Value fields accept letters | `/investments` | Data corruption | High |
| **F03** | Functional | Password accepts less than 4 characters | `/login` | Security | High |
| **F04** | Functional | Incorrect total calculation | `/dashboard` | Data accuracy | Medium |
| **F05** | Functional | Missing currency symbol consistency | `/dashboard` | UX | Low |
| **F06** | Functional | Table not scrollable for many rows | `/investments` | UX | Medium |

---

## 🎯 Bug Discovery URLs

### **Primary Pages to Test:**

1. **Home Page** - `http://localhost:3000/`
   - Bugs: A01, B01, B07, V01, V02, V06

2. **Login Page** - `http://localhost:3000/login`
   - Bugs: A03, A04, F03

3. **Dashboard** - `http://localhost:3000/dashboard`
   - Bugs: A02, A05, A07, B05, P01, P03, P04, F04, F05

4. **Investments** - `http://localhost:3000/investments`
   - Bugs: A08, B02, B03, B06, F02, F06, V04, V05

5. **Loans** - `http://localhost:3000/loans`
   - Bugs: A09, F01, V04

6. **Profile** - `http://localhost:3000/profile`
   - Bugs: A06, A10, V03

### **API Endpoints:**
- **Investments API** - `http://localhost:3000/api/investments`
- **Loans API** - `http://localhost:3000/api/loans`

---

## 🧪 Testing Instructions

### **Browser Testing Matrix:**

| Browser | Version | Key Issues to Test |
|---------|---------|-------------------|
| **Chrome** | Latest | V02, V04, V06, P01, P03 |
| **Firefox** | Latest | B01, B03, B06 |
| **Safari** | Latest | B02, V05 |
| **Edge** | Latest | B04, B05 |

### **Screen Resolution Testing:**

| Resolution | Key Issues to Test |
|------------|-------------------|
| **1920x1080** | All performance issues |
| **1024x768** | V03 (logout button) |
| **375x667** | V01 (banner overlap) |

### **Accessibility Testing Tools:**
- BrowserStack Website Scanner
- WAVE Web Accessibility Evaluator
- axe DevTools
- Lighthouse Accessibility Audit

---

## 📊 Bug Severity Matrix

### **High Severity (Must Fix)**
- A01, A02, A03, A05 (Accessibility)
- B01, B03, B04, B06 (Cross-Browser)
- P01, P03 (Performance)
- F01, F02, F03 (Functional)

### **Medium Severity (Should Fix)**
- A04, A06, A07, A08, A09, A10 (Accessibility)
- B02, B05 (Cross-Browser)
- P02, P04 (Performance)
- V01, V03, V05, F04, F06 (Visual/Functional)

### **Low Severity (Nice to Fix)**
- B07, V02, V04, V06, F05 (Visual/UX)

---

## 🔧 Reproduction Steps

### **Accessibility Bugs:**
1. **A01 - Missing Language Attribute:**
   - Navigate to any page
   - Inspect HTML `<html>` tag
   - Verify missing `lang` attribute

2. **A02 - Missing Alt Text:**
   - Go to `/dashboard`
   - Find company logo image
   - Check for missing `alt` attribute

3. **A03 - No Password Label:**
   - Go to `/login`
   - Inspect password input field
   - Verify no visible label association

### **Cross-Browser Bugs:**
1. **B01 - Firefox Learn More Button:**
   - Open `/` in Firefox
   - Click "Learn More" button
   - Verify it doesn't work

2. **B03 - Firefox Sort Function:**
   - Open `/investments` in Firefox
   - Try to sort table columns
   - Verify sorting doesn't work

3. **B04 - Edge Infinite Loading:**
   - Open any page in Edge
   - Wait for API calls
   - Verify infinite loading state

### **Performance Bugs:**
1. **P01 - Chart Hover CPU Usage:**
   - Go to `/dashboard`
   - Hover over chart repeatedly
   - Monitor CPU usage in DevTools

2. **P02 - Infinite CSS Animations:**
   - Open any page
   - Check for background animations
   - Monitor memory usage

### **Functional Bugs:**
1. **F01 - No Form Validation:**
   - Go to `/loans`
   - Submit form with invalid data
   - Verify it accepts invalid input

2. **F02 - ROI/Value Accept Letters:**
   - Go to `/investments`
   - Enter letters in ROI/Value fields
   - Verify it accepts non-numeric input

---

## 📈 Bug Tracking Metrics

### **Discovery Rate by Category:**
- **Accessibility:** 10 bugs (40%)
- **Cross-Browser:** 7 bugs (28%)
- **Performance:** 4 bugs (16%)
- **Visual/Layout:** 6 bugs (24%)
- **Functional:** 6 bugs (24%)

### **Severity Distribution:**
- **High:** 12 bugs (48%)
- **Medium:** 10 bugs (40%)
- **Low:** 3 bugs (12%)

### **Browser-Specific Issues:**
- **Firefox:** 4 bugs
- **Edge:** 2 bugs
- **Safari:** 1 bug
- **Chrome:** 3 bugs

---

## 🎯 Workshop Learning Objectives

By the end of this workshop, participants should be able to:

1. **Identify accessibility violations** using automated tools
2. **Discover cross-browser compatibility issues** through manual testing
3. **Detect performance problems** using browser dev tools
4. **Document bugs** in a structured format
5. **Prioritize fixes** based on severity and impact
6. **Create comprehensive test reports**
7. **Develop fix recommendations**

---

## 🏆 Success Metrics

- Find **25+ intentional bugs**
- Document **WCAG violations** with specific criteria
- Identify **browser-specific issues**
- Create **comprehensive test reports**
- Develop **fix recommendations**
- Achieve **100% bug discovery rate**

---

## 📝 Notes

- All bugs are **intentionally placed** for educational purposes
- **Do not use in production** environments
- Bugs are designed to be **discoverable** with proper testing
- Each bug has **specific reproduction steps**
- **BrowserStack tools** are recommended for testing

---

**Happy Bug Hunting! 🐛🔍**

