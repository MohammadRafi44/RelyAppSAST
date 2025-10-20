import React from 'react';
import { TouchableOpacity, ActivityIndicator, StyleSheet, View } from 'react-native';
import { ThemedText } from '@core/components';
import { DownloadIcon } from '@assets/svgs';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import colors, { ColorScheme } from '@visuals/colors';
import { _fontPX, _scaleFontSize, _scaleHeight, _scaleWidth } from '@config/ui_config';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface ActionItemProps {
    actionName: string;
    heading?: string;
    footer?: string;
    leadingIcon?: React.ComponentType<any>;
    onPress: () => void;
    onDownloadPress: () => void;
    isDownloading?: boolean;
    disabled?: boolean;
    styles?: {
        actionItem?: any;
        actionInfo?: any;
        actionIcon?: any;
        textColumn?: any;
        actionName?: any;
        actionDate?: any;
        actionDescription?: any;
        downloadButton?: any;
    };
    tileIcon?: React.ReactElement;
}

const ActionItem: React.FC<ActionItemProps> = ({
    actionName,
    heading,
    footer,
    leadingIcon: IconComponent,
    onPress,
    onDownloadPress,
    isDownloading = false,
    disabled = false,
    styles: customStyles = {},
    tileIcon
}) => {
    const { colors } = useAppTheme();
    const { isRTL } = useAppLocalization();
    const defaultStyles = createActionItemStyles(colors);
    const defaultDownloadIcon = <DownloadIcon color={colors.PRIMARY} />;



    const styles = {
        actionItem: [defaultStyles.actionItem, customStyles.actionItem],
        actionInfo: [defaultStyles.actionInfo, customStyles.actionInfo],
        actionIcon: [defaultStyles.actionIcon, customStyles.actionIcon],
        textColumn: [defaultStyles.textColumn, customStyles.textColumn],
        actionName: [defaultStyles.actionName, customStyles.actionName],
        actionDate: [defaultStyles.actionDate, customStyles.actionDate],
        actionDescription: [defaultStyles.actionDescription, customStyles.actionDescription],
        downloadButton: [defaultStyles.downloadButton, customStyles.downloadButton],
    };

    return (
        <TouchableOpacity
            style={styles.actionItem}
            onPress={onPress}
            activeOpacity={0.7}
            disabled={disabled}
        >
            <View style={styles.actionInfo}>
                <View style={styles.actionIcon}>
                    {IconComponent && <IconComponent color={colors.WARNING0} />}
                </View>
                {heading ? (
                    <View style={styles.textColumn}>
                        {heading && (
                            <ThemedText variant="onSurfaceVariant" style={styles.actionDate}>
                                {heading}
                            </ThemedText>
                        )}
                        <ThemedText variant="onSurface" style={styles.actionName}>
                            {actionName}
                        </ThemedText>
                        {footer && (
                            <ThemedText variant="onSurfaceVariant" style={styles.actionDescription}>
                                {footer}
                            </ThemedText>
                        )}
                    </View>
                ) : (
                    <View style={styles.textColumn}>
                        <ThemedText variant="onSurface" style={styles.actionName}>
                            {actionName}
                        </ThemedText>
                        {footer && (
                            <ThemedText variant="onSurfaceVariant" style={styles.actionDescription}>
                                {footer}
                            </ThemedText>
                        )}
                    </View>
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
                    tileIcon || defaultDownloadIcon
                )}
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const createActionItemStyles = (colors: ColorScheme) =>
    StyleSheet.create({
        actionItem: {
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
        actionInfo: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: _scaleWidth(2),
            backgroundColor: colors.ON_PRIMARY,
        },
        actionIcon: {
            width: _fontPX(42),
            height: _fontPX(42),
            borderRadius: _fontPX(22),
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: _scaleWidth(3),
            marginLeft: _scaleWidth(1),
        },
        textColumn: {
            flex: 1,
            flexDirection: 'column',
            backgroundColor: colors.ON_PRIMARY,
            justifyContent: 'center',
            alignItems: 'flex-start',
        },
        actionName: {
            fontSize: _fontPX(15),
            fontWeight: '500',
            fontFamily: 'System',
            color: colors.ON_SURFACE,
        },
        actionDate: {
            fontSize: _scaleFontSize(1.5),
            fontFamily: 'System',
            color: colors.ON_SURFACE_VARIANT,
            marginBottom: _scaleHeight(0.25),
        },
        actionDescription: {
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

export default ActionItem;
