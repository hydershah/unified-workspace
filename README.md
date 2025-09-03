# Unified Workspace - All Your Tools in One Place

A modern web-based wrapper that consolidates multiple business tools into a single, unified dashboard. Access Slack, GoHighLevel, JotForm, DNC checkers, and custom tools all from one central location.

## Features

- **🎯 Unified Dashboard**: Access all your tools from a single interface
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **⚙️ Configurable Tools**: Easy setup for Slack, GoHighLevel, JotForm, DNC checkers, and custom tools
- **💾 Settings Persistence**: Your configurations are saved locally
- **🔄 Auto-Refresh**: Optional automatic refresh of tools
- **⌨️ Keyboard Shortcuts**: Quick access with keyboard shortcuts
- **🌓 Modern UI**: Beautiful, intuitive interface with smooth animations

## Quick Start

1. **Download or Clone**: Get all the files (`index.html`, `styles.css`, `script.js`)

2. **Open in Browser**: Simply open `index.html` in any modern web browser

3. **Configure Tools**: Click the settings button (⚙️) to configure your tool URLs

4. **Start Using**: Click on any tool card or use the sidebar navigation to switch between tools

## Supported Tools

### Pre-configured Tools
- **Slack**: Team communication and collaboration
- **GoHighLevel**: CRM and marketing automation platform
- **JotForm**: Form builder and data collection
- **DNC Checker**: Do Not Call list verification services

### Custom Tools
- **Custom Tool 1 & 2**: Configure any additional web-based tools you need

## Configuration

### Setting Up Tools

1. Click the **Settings** button (⚙️) in the sidebar
2. Enter the URLs for each tool you want to use:
   - **Slack**: Your workspace URL (e.g., `https://yourworkspace.slack.com`)
   - **GoHighLevel**: `https://app.gohighlevel.com`
   - **JotForm**: `https://www.jotform.com/myforms/`
   - **DNC Checker**: Your DNC service provider's URL
   - **Custom Tools**: Any web-based tool URLs

3. Configure general settings:
   - **Auto-refresh**: Automatically refresh tools every 30 minutes
   - **Remember tabs**: Remember the last opened tool when you return

4. Click **Save Settings**

### Default URLs

Some tools come with default URLs that you can modify:
- GoHighLevel: `https://app.gohighlevel.com/`
- Slack: `https://slack.com/signin` (you should change this to your workspace)
- JotForm: `https://www.jotform.com/myforms/`

## Keyboard Shortcuts

- **Ctrl/Cmd + ,**: Open Settings
- **Ctrl/Cmd + R**: Refresh current tool
- **F11**: Toggle fullscreen
- **Escape**: Close modals/settings

## Browser Compatibility

This application works with all modern browsers:
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Important Notes

### CORS and Iframe Limitations

Some tools may not load properly in iframes due to security restrictions:

- **If a tool doesn't load**: The app will show an "Open in New Tab" button
- **Login sessions**: You may need to log into each tool separately
- **Security policies**: Some tools block iframe embedding for security reasons

### Recommended Usage

1. **First-time setup**: Log into each tool in separate browser tabs first
2. **Session management**: Keep your tool accounts logged in
3. **Bookmarks**: Bookmark this page for quick access
4. **Mobile usage**: The interface is fully responsive and touch-friendly

## File Structure

```
wrapper/
├── index.html          # Main HTML file
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Customization

### Adding More Tools

To add additional tools:

1. **Edit HTML** (`index.html`):
   - Add a new nav item in the sidebar
   - Add a new tool card in the dashboard
   - Add a new tool view section

2. **Update JavaScript** (`script.js`):
   - Add the tool to the `defaultUrls` object
   - Add the tool name to the `titles` object
   - Update the settings structure if needed

3. **Style Updates** (`styles.css`):
   - Add any custom styling for your new tool

### Changing the Theme

The app uses CSS custom properties. You can easily change colors by modifying the CSS variables in `styles.css`.

## Troubleshooting

### Tool Won't Load
- Check if the URL is correct in settings
- Try opening the tool in a new tab first
- Some tools may block iframe embedding

### Settings Not Saving
- Make sure your browser allows localStorage
- Check browser console for any JavaScript errors
- Try clearing browser cache and reconfiguring

### Mobile Issues
- Use the hamburger menu (☰) to access the sidebar
- Swipe gestures work for navigation
- All features are touch-optimized

## Security Considerations

- All settings are stored locally in your browser
- No data is sent to external servers (except the tools themselves)
- Each tool maintains its own authentication
- Consider using this on a secure, private network for business tools

## Support

This is a standalone application that runs entirely in your browser. For issues:

1. Check the browser console for error messages
2. Verify all tool URLs are correct
3. Ensure your browser supports modern JavaScript features
4. Try refreshing the page or clearing browser cache

## License

This project is open source and available for personal and commercial use.

---

**Enjoy your unified workspace! 🚀**
