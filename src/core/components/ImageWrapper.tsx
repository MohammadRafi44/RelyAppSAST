import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { CachedImageProps } from '@core/types/common_types';
import { useAppTheme } from '@core/hooks/useAppTheme';

const ImageWrapper: React.FC<CachedImageProps> = ({
  source,
  placeholder,
  errorPlaceholder,
  resizeMode = FastImage.resizeMode.cover,
  style,
  imageStyle,
  tintColor
}) => {
  const { colors } = useAppTheme();
  
  const defaultPlaceholder = <ActivityIndicator size="small" color={colors.ON_SURFACE_VARIANT} style={styles.loaderStyle}/>;
  const defaultErrorPlaceholder = <View style={[styles.errorPlaceholder, { backgroundColor: colors.SURFACE_VARIANT }]} />;
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const handleLoadEnd = () => setIsLoading(false);
  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <View style={[styles.container, style]}>
      {isLoading && (placeholder || defaultPlaceholder)}
      {hasError
        ? (errorPlaceholder || defaultErrorPlaceholder)
        : (
          <FastImage
            source={typeof source === 'string' ? { uri: source } : source}
            style={[StyleSheet.absoluteFill, imageStyle as any]}
            resizeMode={resizeMode}
            onLoadEnd={handleLoadEnd}
            onError={handleError}
            tintColor={tintColor as string}
          />
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  errorPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
    ...StyleSheet.absoluteFillObject,
  },
  loaderStyle:{
    top: 0,
    right:0,
    bottom:0,
    left:0,
    position:'absolute',
  }
});

export default ImageWrapper;


//Example usage:
{/* <ImageWrapper
source="https://via.placeholder.com/300"
style={styles.image}
placeholder={<ActivityIndicator size="large" color="#ff0000" />}
errorPlaceholder={<View style={styles.errorImage} />}
/> */}
