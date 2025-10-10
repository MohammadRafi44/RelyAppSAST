# iOS Simulator File Access Guide

## Finding Downloaded Files on iOS Simulator

### Method 1: Using the Debug Button (Recommended)
1. Run the app in development mode (`__DEV__ = true`)
2. Navigate to the Salary Certificate screen
3. Download a file
4. Tap the "Show Downloaded Files" debug button
5. This will show you the exact file path and list all downloaded files

### Method 2: Accessing Files via Simulator
1. Open iOS Simulator
2. Go to **Device** → **Files** → **App Name** → **Documents** or **Cache**
3. Look for your downloaded PDF files

### Method 3: Using Xcode
1. Open Xcode
2. Go to **Window** → **Devices and Simulators**
3. Select your simulator
4. Click on your app
5. Click **Download Container** to access the app's file system
6. Navigate to the Documents or Cache folder

### Method 4: Using Terminal (Advanced)
```bash
# Find the simulator directory
xcrun simctl list devices

# Access the app's container
xcrun simctl get_app_container booted com.your.app.bundle.id data

# Navigate to the cache directory
cd /path/to/simulator/data/Containers/Data/Application/[UUID]/Library/Caches
```

## File Locations

### iOS Simulator File Paths:
- **Cache Directory**: `/Users/[username]/Library/Developer/CoreSimulator/Devices/[device-id]/data/Containers/Data/Application/[app-uuid]/Library/Caches/`
- **Documents Directory**: `/Users/[username]/Library/Developer/CoreSimulator/Devices/[device-id]/data/Containers/Data/Application/[app-uuid]/Documents/`

### Android File Paths:
- **Downloads Directory**: `/storage/emulated/0/Download/`

## Debug Features Added

1. **Debug Button**: Shows all downloaded files and their locations
2. **Console Logging**: File paths are logged to console
3. **File Listing**: Lists all files in the download directory
4. **Alert with File Path**: Shows exact file location after download

## Troubleshooting

### If you can't find files:
1. Check the console logs for the exact file path
2. Use the debug button to see all files
3. Make sure the file was actually downloaded (check success message)
4. Try downloading again and check the console

### If files are corrupted:
1. Check the API response in console
2. Verify the blob conversion is working
3. Check file permissions

## Testing the Download

1. Run the app: `npx react-native run-ios`
2. Navigate to Salary Certificate screen
3. Download a file
4. Check console for file path
5. Use debug button to verify file exists
6. Open file using the alert dialog

## Notes

- Files are saved to the app's cache directory on iOS for better accessibility
- The debug button only appears in development mode (`__DEV__ = true`)
- Files can be opened directly from the app using the alert dialog
- For production, consider using a different storage strategy or file sharing
