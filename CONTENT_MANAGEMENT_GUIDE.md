# Content Management System

This guide explains the content management system implemented for handling Privacy Policy and Terms & Conditions content in the AGFS Employee App.

## Overview

The content management system provides a robust solution for loading, caching, and displaying content from multiple sources with intelligent fallback mechanisms.

## Features

- **Multi-source content loading**: CMS, local cache, and local assets
- **Intelligent caching**: Redux-based state management with persistence
- **Network-aware loading**: Different strategies based on connectivity
- **Background refresh**: Automatic content updates when online
- **Fallback mechanisms**: Graceful degradation when sources fail
- **TypeScript support**: Full type safety throughout

## Architecture

### Components

1. **ContentService** (`src/core/services/contentService.ts`)
   - Handles all content loading logic
   - Manages network connectivity
   - Implements caching strategies
   - Provides fallback mechanisms

2. **ContentSlice** (`src/core/state/contentSlice.ts`)
   - Redux slice for content state management
   - Handles loading states
   - Manages content caching
   - Tracks fetch attempts

3. **useContent Hook** (`src/core/hooks/useContent.ts`)
   - React hook for easy content management
   - Provides loading states
   - Handles content refresh
   - Manages cache clearing

4. **PolicyBottomSheet** (`src/features/auth/presentation/components/PolicyBottomSheet.tsx`)
   - UI component for displaying content
   - Integrates with content management system
   - Handles user interactions

## Usage

### Basic Usage

```typescript
import { useContent } from '@core/hooks';

const MyComponent = () => {
  const {
    content,
    isLoading,
    loadContent,
    refreshInBackground,
    isConnected,
  } = useContent('PrivacyPolicy');

  // Load content when component mounts
  useEffect(() => {
    loadContent();
  }, []);

  return (
    <View>
      {isLoading ? (
        <ActivityIndicator />
      ) : (
        <Text>{content?.contentValue}</Text>
      )}
    </View>
  );
};
```

### Advanced Usage

```typescript
const MyComponent = () => {
  const { content, loadContent, refreshInBackground } = useContent('TermsandConditions');

  // Force refresh content
  const handleRefresh = async () => {
    try {
      await loadContent(true); // Force refresh
    } catch (error) {
      console.error('Failed to refresh content:', error);
    }
  };

  // Background refresh
  useEffect(() => {
    const interval = setInterval(async () => {
      const wasUpdated = await refreshInBackground();
      if (wasUpdated) {
        console.log('Content was updated in background');
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [refreshInBackground]);

  return (
    // Your component JSX
  );
};
```

## Content Loading Strategy

### 1. First Load (App Launch)
1. Check for cached content in Redux store
2. If cached content exists and is not expired, use it immediately
3. If no cache or expired, attempt to load from CMS
4. If CMS fails, fallback to local assets
5. If all sources fail, show error message

### 2. Subsequent Loads
1. Use cached content immediately for fast UX
2. If online, attempt background refresh
3. Update UI if new content is available

### 3. Offline Mode
1. Use cached content if available
2. If no cache, load from local assets
3. Show appropriate offline indicators

## Configuration

### ContentService Configuration

```typescript
const config: ContentServiceConfig = {
  cmsBaseUrl: 'https://your-cms-url.com/api',
  timeout: 10000, // 10 seconds
  cacheExpiry: 24 * 60 * 60 * 1000, // 24 hours
};
```

### Content Keys

The system supports the following content keys:
- `PrivacyPolicy` - Privacy Policy content
- `TermsandConditions` - Terms and Conditions content

## Error Handling

The system provides comprehensive error handling:

1. **Network Errors**: Automatic fallback to local assets
2. **CMS Errors**: Graceful degradation with user notifications
3. **Parse Errors**: Fallback to cached or local content
4. **Timeout Errors**: Retry with exponential backoff

## Caching Strategy

### Cache Expiry
- Content is cached for 24 hours by default
- Expired content is refreshed when online
- Background refresh checks every 30 seconds

### Cache Storage
- Redux store for in-memory caching
- Redux Persist for persistent storage
- Automatic cleanup of expired content

## Network Awareness

The system automatically detects network connectivity and adjusts behavior:

- **Online**: Attempts CMS fetch with local fallback
- **Offline**: Uses cached content or local assets
- **Connection Changes**: Automatically switches strategies

## Testing

Run the test suite:

```bash
npm test contentService.test.ts
```

The test suite covers:
- Content loading from different sources
- Caching behavior
- Network state handling
- Error scenarios
- Fallback mechanisms

## Troubleshooting

### Common Issues

1. **Content not loading**
   - Check network connectivity
   - Verify CMS URL configuration
   - Check local assets file

2. **Stale content**
   - Clear app cache
   - Force refresh content
   - Check cache expiry settings

3. **Performance issues**
   - Reduce background refresh frequency
   - Optimize content size
   - Check memory usage

### Debug Logging

Enable debug logging by setting:

```typescript
console.log('Content management debug enabled');
```

This will log:
- Content loading attempts
- Cache hits/misses
- Network state changes
- Error details

## Future Enhancements

1. **Content Versioning**: Track content versions for better updates
2. **Compression**: Compress content for better performance
3. **Analytics**: Track content usage and performance
4. **A/B Testing**: Support for content variants
5. **Real-time Updates**: WebSocket-based content updates

## Dependencies

- `@react-native-community/netinfo` - Network connectivity
- `@reduxjs/toolkit` - State management
- `redux-persist` - Persistent storage
- `react-native-render-html` - HTML rendering

## Installation

1. Install dependencies:
```bash
npm install @react-native-community/netinfo
```

2. For iOS, add to `ios/Podfile`:
```ruby
pod 'RNCNetInfo', :path => '../node_modules/@react-native-community/netinfo'
```

3. For Android, no additional setup required.

## Support

For issues or questions regarding the content management system, please refer to the development team or create an issue in the project repository.
