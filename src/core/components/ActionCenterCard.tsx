import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ActionItem, ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { BankDetailsIcon, RedirectIcon } from '@assets/svgs';
import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  isPortrait,
} from '@core/config/ui_config';
import app_fonts, { ETextVariant } from '@visuals/app_fonts';
import Ionicons from 'react-native-vector-icons/Ionicons';


interface ActionItem {
  id: string;
  title: string;
  jobId: string;
  leadingIcon?: React.FC<any>;
  onPress?: () => void;
}

interface ActionCenteredCardProps {
  title: string;
  subTitle: string;
  onPress?: () => void;
  actionsOpen: number;
  actions: ActionItem[];
}



export const ActionCenterCard: React.FC<ActionCenteredCardProps> = ({
  title,
  subTitle,
  onPress,
  actionsOpen,
  actions,
}) => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createJobPortalCardStyles(colors, isRTL);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Card Header */}
      <ThemedView style={styles.cardHeader} overrideTheme>
        <ThemedText variant="onSurface" style={styles.cardTitle} size={ETextVariant.Size_02_Weight_500}>
          {title}
        </ThemedText>
        <TouchableOpacity
          style={styles.expandIcon}
          onPress={onPress}
          activeOpacity={0.7}
        >
          <RedirectIcon
            width={styles.redirectIconSize.fontSize}
            height={styles.redirectIconSize.fontSize}
            color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
          />
        </TouchableOpacity>
      </ThemedView>

      {/* Applications Open */}
      <ThemedView style={styles.applicationsContainer} overrideTheme>
        <ThemedText variant="onSurface" style={styles.applicationsTextCount} size={ETextVariant.Size_08_Weight_500}>
          {actionsOpen}
        </ThemedText>
        <ThemedText variant="onSurface" style={styles.applicationsText} size={ETextVariant.Size_02_Weight_500}>
          {subTitle}
        </ThemedText>
      </ThemedView>

      {/* Job Listings */}
      <ThemedView style={styles.jobsList} overrideTheme>
        {actions.map((action, index) => (
          <ActionItem
          key={action.id}
          actionName={action.title}
          heading={action.jobId}
          leadingIcon={BankDetailsIcon}
          onPress={() =>{}}
          onDownloadPress={() =>{}}
          isDownloading={false}
          disabled={false}
          tileIcon={
            <Ionicons
              name={isRTL ? 'chevron-backword' : 'chevron-forward'}
              size={20}
              color={colors.ON_SURFACE_VARIANT}
            />
          }
        />
          // <TouchableOpacity
          //   key={action.id}
          //   style={styles.actionItem}
          //   onPress={action.onPress}
          //   activeOpacity={0.7}
          // >
          //   <ThemedView style={styles.actionIcon} overrideTheme>
          //     <BriefCaseIcon
          //       width={styles.briefCaseIcon.fontSize}
          //       height={styles.briefCaseIcon.fontSize}
          //       color={colors.WARNING0}
          //     />
          //   </ThemedView>
          //   <ThemedView style={styles.actionDetails} overrideTheme>
          //     <ThemedText variant="onSurface" style={styles.actionTitle}>
          //       {t(`profile.jobPortal.${action.id}`, action.title)}
          //     </ThemedText>
          //     <ThemedText variant="onSurfaceVariant" style={styles.actionId}>
          //       {t('profile.jobPortal.jobId', { id: action.jobId })}
          //     </ThemedText>
          //   </ThemedView>
          //   <ThemedView style={styles.actionChevronIcon} overrideTheme>
          //     <EvilIcons name={isRTL ? 'chevron-left' : 'chevron-right'} size={styles.rightIconSize.fontSize} color={colors.ON_SURFACE_VARIANT} />
          //   </ThemedView>
          // </TouchableOpacity>
        ))}
      </ThemedView>
    </TouchableOpacity>
  );
};



export const createJobPortalCardStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    expandIcon: {
      width: isPortrait ? _scaleHeight(4) : _scaleWidth(4),
      height: isPortrait ? _scaleHeight(4) : _scaleWidth(4),
      borderRadius: isPortrait ? _scaleHeight(2) : _scaleWidth(2),
      backgroundColor: colors.SURFACE_CONTAINER,
      justifyContent: 'center',
      alignItems: 'center',
    },
    redirectIconSize: {
      fontSize: _scaleFontSize(2), // 2% of screen width
    },
    card: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: _scaleBorderRadius(2), // 2% of screen height
      padding: _scaleWidth(4), // 4% of screen width
      marginHorizontal: _scaleWidth(4), // 4% of screen width for side margins
      marginBottom: _scaleHeight(2), // 2% of screen height
      // iOS shadow
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.20,
      shadowRadius: 3,
      // Android shadow
      elevation: 4,
    },
    cardHeader: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      marginBottom: _scaleHeight(2), // 2% of screen height
    },
    cardTitle: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.medium,
      
    },
    applicationsContainer: {
      marginBottom: _scaleHeight(1),
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'baseline',
    },
    applicationsText: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.medium,
    },
    applicationsTextCount: {
      fontSize: _scaleFontSize(4),
      fontFamily: app_fonts.bold,
      marginRight: isRTL ? 0 : _scaleWidth(3),
      marginLeft: isRTL ? _scaleWidth(3) : 0,
    },
    jobsList: {
      marginTop: _scaleHeight(1), // 1% of screen height
    },
    actionItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingVertical: _scaleHeight(1.8), // 1% of screen height
      paddingHorizontal: _scaleWidth(2),
      borderWidth: 1,
      borderRadius: _scaleBorderRadius(1),
      marginBottom: _scaleHeight(1),
      borderColor: colors.OUTLINE,
    },
    actionIcon: {
      width: _scaleWidth(8), // 8% of screen width
      height: _scaleWidth(8), // 8% of screen width
      borderRadius: _scaleWidth(4), // 4% of screen width
      backgroundColor: colors.WARNING90,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? _scaleWidth(3) : _scaleWidth(3), // 3% of screen width
      marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
    },
    briefCaseIcon: {
      fontSize: _scaleFontSize(2.5),
    },
    iconText: {
      fontSize: _scaleFontSize(2), // 2% of screen width
    },
    actionDetails: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
    },
    actionTitle: {
      fontSize: _scaleFontSize(2), // 2% of screen width
      marginBottom: _scaleHeight(0.25), // 0.25% of screen height
      fontFamily: app_fonts.medium,
    },
    actionId: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE_VARIANT,
    },
    actionChevronIcon: {
      marginLeft: isRTL ? 0 : _scaleWidth(2), // 2% of screen width
      marginRight: isRTL ? _scaleWidth(2) : 0, // 2% of screen width
    },
    rightIconSize: {
      fontSize: _scaleFontSize(4),
    },
  }); 