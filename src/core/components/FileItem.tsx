import React from 'react';
import { TouchableOpacity, ActivityIndicator, StyleSheet, View } from 'react-native';
import { ThemedText } from '@core/components';
import { DownloadIcon } from '@assets/svgs';
import { useAppTheme } from '@core/hooks';
import { ColorScheme } from '@visuals/colors';
import { _fontPX, _scaleFontSize, _scaleHeight, _scaleWidth } from '@config/ui_config';

interface FileItemProps {
    fileName: string;
    date?: string;
    description?: string;
    icon?: React.ComponentType<any>;
    onPress: () => void;
    onDownloadPress: () => void;
    isDownloading?: boolean;
    disabled?: boolean;
    styles?: {
        fileItem?: any;
        fileInfo?: any;
        fileIcon?: any;
        textColumn?: any;
        fileName?: any;
        fileDate?: any;
        fileDescription?: any;
        downloadButton?: any;
    };
    downloadIcon?: React.ReactElement;
}

const FileItem: React.FC<FileItemProps> = ({
    fileName,
    date,
    description,
    icon: IconComponent = DownloadIcon,
    onPress,
    onDownloadPress,
    isDownloading = false,
    disabled = false,
    styles: customStyles = {},
    downloadIcon
}) => {
    const { colors } = useAppTheme();
    const defaultStyles = createFileItemStyles(colors);
    const defaultDownloadIcon = <DownloadIcon color={colors.PRIMARY} />;


    const styles = {
        fileItem: [defaultStyles.fileItem, customStyles.fileItem],
        fileInfo: [defaultStyles.fileInfo, customStyles.fileInfo],
        fileIcon: [defaultStyles.fileIcon, customStyles.fileIcon],
        textColumn: [defaultStyles.textColumn, customStyles.textColumn],
        fileName: [defaultStyles.fileName, customStyles.fileName],
        fileDate: [defaultStyles.fileDate, customStyles.fileDate],
        fileDescription: [defaultStyles.fileDescription, customStyles.fileDescription],
        downloadButton: [defaultStyles.downloadButton, customStyles.downloadButton],
    };

    return (
        <TouchableOpacity
            style={styles.fileItem}
            onPress={onPress}
            activeOpacity={0.7}
            disabled={disabled}
        >
            <View style={styles.fileInfo}>
                <View style={styles.fileIcon}>
                    <IconComponent color={colors.ON_SECONDARY_VARIANT} />
                </View>
                {date || description ? (
                    <View style={styles.textColumn}>
                        {date && (
                            <ThemedText variant="onSurfaceVariant" style={styles.fileDate}>
                                {date}
                            </ThemedText>
                        )}
                        <ThemedText variant="onSurface" style={styles.fileName}>
                            {fileName}
                        </ThemedText>
                        {description && (
                            <ThemedText variant="onSurfaceVariant" style={styles.fileDescription}>
                                {description}
                            </ThemedText>
                        )}
                    </View>
                ) : (
                    <ThemedText variant="onSurface" style={styles.fileName}>
                        {fileName}
                    </ThemedText>
                )}
            </View>
            <TouchableOpacity
                style={styles.downloadButton}
                onPress={onDownloadPress}
                activeOpacity={0.7}
                disabled={disabled || isDownloading}
            >
                {isDownloading ? (
                    <ActivityIndicator size="small" color={colors.PRIMARY} />
                ) : (
                    downloadIcon || defaultDownloadIcon
                )}
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const createFileItemStyles = (colors: ColorScheme) =>
    StyleSheet.create({
        fileItem: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingVertical: _scaleHeight(1.5),
            paddingHorizontal: _scaleWidth(2),
            marginVertical: _scaleHeight(0.5),
            backgroundColor: colors.ON_PRIMARY,
            borderRadius: _fontPX(12),
            borderWidth: 1,
            borderColor: colors.OUTLINE,
        },
        fileInfo: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: _scaleWidth(2),
            backgroundColor: colors.ON_PRIMARY,
        },
        fileIcon: {
            width: _scaleWidth(8),
            height: _scaleWidth(8),
            borderRadius: _fontPX(12),
            backgroundColor: colors.SURFACE_CONTAINER,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: _scaleWidth(2),
        },
        textColumn: {
            flex: 1,
            flexDirection: 'column',
            backgroundColor: colors.ON_PRIMARY,
            justifyContent: 'center',
            alignItems: 'flex-start',
        },
        fileName: {
            fontSize: _fontPX(15),
            fontWeight: '500',
            fontFamily: 'System',
            color: colors.ON_SURFACE,
        },
        fileDate: {
            fontSize: _scaleFontSize(1.5),
            fontFamily: 'System',
            color: colors.ON_SURFACE_VARIANT,
            marginBottom: _scaleHeight(0.25),
        },
        fileDescription: {
            fontSize: _scaleFontSize(1.5),
            fontFamily: 'System',
            color: colors.ON_SURFACE_VARIANT,
            marginTop: _scaleHeight(0.5),
        },
        downloadButton: {
            width: _scaleWidth(8),
            height: _scaleWidth(8),
            borderRadius: _fontPX(12),
            justifyContent: 'center',
            alignItems: 'center',
        },
    });

export default FileItem;
