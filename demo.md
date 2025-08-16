# Solid Profile Viewer Demo Guide

## 🚀 Quick Demo

### 1. Start the Application
```bash
npm run dev
```
Open http://localhost:3000 in your browser.

### 2. Default Profile
- The app automatically loads Sir Tim Berners-Lee's profile
- You'll see his profile image, name, title, and organization
- Navigate through the Overview, Contacts, and Storages tabs

### 3. Test Different WebIDs

#### Example 1: Sir Tim Berners-Lee (Solid Community)
```
https://timbl.solidcommunity.net/profile/card#me
```
- **Expected**: Profile image, name "Tim Berners-Lee", title "Director"
- **Features**: Contacts, storages, organization information

#### Example 2: Inrupt Profile
```
https://id.inrupt.com/timbl?lookup
```
- **Expected**: Alternative profile view with similar information
- **Note**: May have different content structure

#### Example 3: Test with Invalid WebID
```
https://invalid-webid.example.com
```
- **Expected**: Error message with helpful troubleshooting tips
- **Features**: Retry button, go to default profile option

### 4. Interactive Features

#### WebID Input
- Type a new WebID in the header input field
- Press Enter or click the search button
- Watch the URL update with the new webid parameter
- See real-time profile loading with spinner

#### Tab Navigation
- **Overview**: Profile summary, WebID info, quick stats
- **Contacts**: List of profile contacts with avatars
- **Storages**: Storage locations and types

#### Responsive Design
- Resize browser window to test mobile/tablet layouts
- Test touch interactions on mobile devices
- Verify all elements remain accessible

### 5. Error Scenarios

#### Network Issues
- Disconnect internet and try to load a profile
- **Expected**: Network error with retry options

#### Invalid URLs
- Try malformed URLs like "not-a-url"
- **Expected**: Validation error message

#### Unsupported Content Types
- Try WebIDs that return only HTML without RDF
- **Expected**: Content type error with suggestions

### 6. Performance Testing

#### Loading States
- Watch the beautiful loading spinner
- Notice smooth transitions between states
- Test with slow network (Chrome DevTools)

#### Caching
- Navigate between different profiles
- Notice fast loading for previously visited profiles

### 7. Accessibility Features

#### Keyboard Navigation
- Use Tab to navigate through interactive elements
- Press Enter to submit forms
- Use arrow keys in tab navigation

#### Screen Reader Support
- Alt text for profile images
- Semantic HTML structure
- ARIA labels where appropriate

## 🎯 Demo Scenarios

### Scenario 1: Developer Introduction
**Goal**: Show the technical capabilities
1. Start with default profile
2. Explain the RDF parsing (Turtle, JSON-LD)
3. Show the clean, modern UI
4. Demonstrate responsive design

### Scenario 2: End User Experience
**Goal**: Show user-friendly interface
1. Load a profile with rich data
2. Navigate through tabs
3. Show contact interactions
4. Demonstrate error handling

### Scenario 3: Technical Deep Dive
**Goal**: Show code quality and architecture
1. Open browser DevTools
2. Show network requests and responses
3. Explain the component structure
4. Demonstrate TypeScript types

## 🔍 Testing Checklist

- [ ] Default profile loads correctly
- [ ] WebID input accepts valid URLs
- [ ] Error handling works for invalid inputs
- [ ] Responsive design on different screen sizes
- [ ] Tab navigation functions properly
- [ ] Contact cards display correctly
- [ ] Storage information is shown
- [ ] Loading states are smooth
- [ ] Error messages are helpful
- [ ] URL parameters update correctly

## 🚨 Common Issues & Solutions

### Issue: Profile not loading
**Solution**: Check if the WebID is publicly accessible and returns RDF data

### Issue: Images not displaying
**Solution**: The app shows fallback avatars for missing images

### Issue: Slow loading
**Solution**: Check network connectivity and WebID server response time

### Issue: Layout broken on mobile
**Solution**: Ensure browser is up to date and supports modern CSS features

## 🎉 Success Indicators

- ✅ Profile information displays correctly
- ✅ All tabs show appropriate content
- ✅ Error handling provides helpful feedback
- ✅ UI is responsive and accessible
- ✅ Performance is smooth and fast
- ✅ Code quality meets professional standards

---

**Ready to demo?** Start with the default profile and then explore different WebIDs to showcase the full range of capabilities!
