# FinStack Workshop - BFSI Demo Application

A complete Next.js Banking/Finance/Insurance (BFSI) demo web application with **intentional bugs** designed for BrowserStack workshop participants to discover using Live, Automate, Website Scanner, and Test Management tools.

## 🎯 Workshop Purpose

This application simulates a simplified fintech dashboard with **15+ intentional bugs** across different categories:
- **Accessibility violations** (WCAG 2.1 AA criteria)
- **Cross-browser compatibility issues**
- **Performance problems**
- **Visual inconsistencies**
- **Functional bugs**

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🏗️ Tech Stack

- **Next.js** (latest, app router)
- **Tailwind CSS** (styling)
- **React Hook Form** (form handling)
- **Chart.js** (investment data visualization)
- **Axios** (mock API calls)

## 📂 Application Structure

### Pages & Features

1. **Home (/)** - BFSI overview with navigation
2. **Login (/login)** - Email + Password authentication
3. **Dashboard (/dashboard)** - Financial summary with charts
4. **Investments (/investments)** - Portfolio management
5. **Loans (/loans)** - Loan application forms
6. **Profile (/profile)** - User account management

## 🐛 Intentional Bugs for Testing

### Accessibility Violations (WCAG 2.1 AA)

1. **Missing language attribute** (WCAG 3.1.1) - HTML lang attribute
2. **Missing alt text** (WCAG 1.1.1) - Company logo without alt
3. **No visible label for password** (WCAG 1.3.1) - Login form
4. **Missing aria-describedby** (WCAG 1.3.1) - Error messages
5. **Poor color contrast** (WCAG 1.4.3) - Dashboard card text
6. **Incorrect heading hierarchy** (WCAG 1.3.1) - Profile page
7. **Missing skip navigation link** (WCAG 2.4.1)
8. **Keyboard focus order issues** (WCAG 2.4.3) - Investments page
9. **Missing form role** (WCAG 4.1.2) - Loans page
10. **Screen reader heading issues** (WCAG 1.3.1) - Profile page

### Cross-Browser Compatibility Issues

11. **Firefox-specific JS bug** - "Learn More" button doesn't work
12. **Safari table header misalignment** - Investments page
13. **Firefox sort functionality broken** - Investments table
14. **Edge infinite loading loop** - API calls never resolve
15. **Edge CSS vendor prefix issue** - Export button disabled

### Performance Issues

16. **High CPU usage on chart hover** - Unoptimized re-renders
17. **Infinite CSS animations** - Background performance drain
18. **Unoptimized images** - Large uncompressed files

### Visual & Layout Bugs

19. **Banner text overlaps navbar** - Small screen responsive issue
20. **Logout button off-screen** - 1024x768 resolution issue
21. **Table header misalignment** - Safari-specific styling

## 🧪 Testing Instructions for Workshop Participants

### Using BrowserStack Live

1. **Open the application in different browsers:**
   - Chrome (latest)
   - Firefox (latest)
   - Safari (latest)
   - Edge (latest)

2. **Test responsive design:**
   - Desktop (1920x1080)
   - Tablet (1024x768)
   - Mobile (375x667)

3. **Navigate through all pages:**
   - Home → Login → Dashboard → Investments → Loans → Profile

### Using BrowserStack Website Scanner

1. **Run accessibility scans** to detect WCAG violations
2. **Check performance metrics** for optimization opportunities
3. **Validate cross-browser compatibility**

### Using BrowserStack Test Management

1. **Create test cases** for each identified bug
2. **Document reproduction steps**
3. **Assign severity levels** to bugs
4. **Track resolution progress**

## 🔍 Bug Discovery Checklist

### Accessibility Testing
- [ ] Run screen reader tests
- [ ] Check keyboard navigation
- [ ] Validate color contrast ratios
- [ ] Test with high contrast mode
- [ ] Verify focus indicators

### Cross-Browser Testing
- [ ] Test all interactive elements
- [ ] Verify form submissions
- [ ] Check responsive layouts
- [ ] Validate CSS rendering
- [ ] Test JavaScript functionality

### Performance Testing
- [ ] Monitor CPU usage
- [ ] Check memory leaks
- [ ] Validate image optimization
- [ ] Test loading times
- [ ] Check animation performance

## 🎨 Design Notes

- **Banking theme** with blues and greys
- **Intentional visual inconsistencies** (margins/paddings)
- **Modern UI** with subtle performance issues
- **Responsive design** with layout bugs

## 🚀 Deployment

The application is ready for deployment on Vercel:

```bash
npm run build
```

## 📝 Workshop Goals

Participants should be able to:

1. **Identify accessibility violations** using automated tools
2. **Discover cross-browser compatibility issues** through manual testing
3. **Detect performance problems** using browser dev tools
4. **Document bugs** in a structured format
5. **Prioritize fixes** based on severity and impact

## 🏆 Success Metrics

- Find **15+ intentional bugs**
- Document **WCAG violations** with specific criteria
- Identify **browser-specific issues**
- Create **comprehensive test reports**
- Develop **fix recommendations**

---

**Note:** This application contains intentional bugs for educational purposes. Do not use in production environments.

**Test this with BrowserStack!** 🚀
