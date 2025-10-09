import BottomSheet, {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetView,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemeInput } from '@component/ThemInput';
import app_fonts from '@visuals/app_fonts';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ColorScheme } from '@visuals/colors';
import { _scaleFontSize, _scaleHeight, _scaleWidth } from '@config/ui_config';
import { ThemedIconButton } from '@component';

interface Props {
    bottomSheetRef: React.RefObject<BottomSheetModal>;
    title: string;
    message?: string; // Optional message
    inputField?: {
        label: string;
        value: string;
        onChangeText: (text: string) => void;
        placeholder?: string;
    }; // Optional input field
    onButtonPress?: () => void;
    buttonLabel?: string;
    isGenerating?: boolean;
    loadingText?: string;
}

const CommonBottomSheet: React.FC<Props> = ({
    bottomSheetRef,
    title,
    message,
    inputField,
    onButtonPress,
    buttonLabel = 'OK',
    isGenerating = false,
    loadingText = 'Loading...',
}) => {
    const { colors } = useAppTheme();
    const { isRTL } = useAppLocalization();
    const styles = createCommonBottomSheetStyles(colors, isRTL);
    const renderBackdrop = (props: any) => (
        <BottomSheetBackdrop
            {...props}
            disappearsOnIndex={-1}
            appearsOnIndex={0}
            opacity={0.5}
        />
    );

    return (
        <BottomSheet
            ref={bottomSheetRef}
            index={-1}
            backdropComponent={renderBackdrop}
            enablePanDownToClose
            enableDynamicSizing={true}
            backgroundStyle={styles.bottomSheetBackgroundStyle}
            containerStyle={styles.bottomSheetContainerStyle}
            handleIndicatorStyle={styles.handleIndicatorStyles}
        >
            <BottomSheetView style={styles.content}>
                {/* Header with close button */}
                <View style={styles.header}>
                    <View />
                    <TouchableOpacity
                        style={styles.closeIconContainer}
                        activeOpacity={1}
                        onPress={() => bottomSheetRef.current?.close()}
                    >
                        <Icon
                            name="close"
                            size={18}
                            color={colors.ON_SURFACE}
                        />
                    </TouchableOpacity>
                </View>

                <ThemedText style={styles.title}>{title}</ThemedText>
                <View style={styles.extraPadding} />
                {/* Conditionally render message */}
                {message && (
                    <ThemedText style={styles.message} variant="onSurfaceVariant">
                        {message}
                    </ThemedText>
                )}

                {/* Conditionally render input field */}
                {inputField && (
                    <ThemeInput
                        label={inputField.label}
                        value={inputField.value}
                        onChangeText={inputField.onChangeText}
                        placeholder={inputField.placeholder}
                        style={styles.inputField}
                    />
                )}
                <View style={styles.extraPadding} />

                {/* Generate Document Button - Fixed at Bottom */}
                <ThemedIconButton
                    text={buttonLabel}
                    onPress={onButtonPress ?? (() => { })}
                    disabled={inputField?.value?.length ? false : true}
                    isLoading={isGenerating}
                    loadingText={loadingText}
                />
            </BottomSheetView>
        </BottomSheet>
    );
};

export default CommonBottomSheet;

export const createCommonBottomSheetStyles = (
    colors: ColorScheme,
    isRTL: boolean = false,
) =>
    StyleSheet.create({
        content: {
            paddingHorizontal: _scaleWidth(4),
            paddingTop: _scaleHeight(0),
            paddingBottom: _scaleHeight(4),
            justifyContent: 'space-between',
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: _scaleHeight(1),
            marginBottom: _scaleHeight(1),
        },
        dragHandle: {
            width: 40,
            height: 4,
            backgroundColor: colors.OUTLINE,
            borderRadius: 2,
        },
        closeIconContainer: {
            width: 24,
            height: 24,
            borderRadius: 12, // Makes it circular
            borderWidth: 1,
            borderColor: '#000000', // Dark border
            justifyContent: 'center',
            alignItems: 'center',
        },
        extraPadding: {
            padding: _scaleWidth(2),
        },
        title: {
            fontSize: _scaleFontSize(3),
            fontFamily: app_fonts.medium,
            marginBottom: _scaleHeight(1),
            textAlign: isRTL ? 'right' : 'left',
        },
        message: {
            fontSize: _scaleFontSize(2),
            marginBottom: _scaleHeight(4),
            textAlign: isRTL ? 'right' : 'left',
        },
        inputField: {
            marginBottom: _scaleHeight(2),
        },
        bottomSheetBackgroundStyle: {
            backgroundColor: colors.BACKGROUND,
        },
        bottomSheetContainerStyle: {
            paddingBottom: _scaleHeight(2),
        },
        handleIndicatorStyles: {
            backgroundColor: colors.OUTLINE,
            width: '15%',
        },
    });
