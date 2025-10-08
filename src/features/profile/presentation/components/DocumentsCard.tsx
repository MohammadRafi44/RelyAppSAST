import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createDocumentsCardStyles } from '../styles/DocumentsCardStyles';
import { RedirectIconComp } from './RedirectIconComp';
import {
  CertificateIcon,
  DriverIcon,
  PassportIcon,
  VisaIcon,
} from '@assets/svgs';
import { SvgProps } from 'react-native-svg';

interface DocumentItem {
  id: string;
  title: string;
  icon: React.FC<SvgProps>;
  onPress?: () => void;
}

interface DocumentsCardProps {
  onPress?: () => void;
  documents?: DocumentItem[];
}

const defaultDocuments: DocumentItem[] = [
  {
    id: 'passport',
    title: 'Passport',
    icon: PassportIcon,
  },
  {
    id: 'visa-id',
    title: 'Visa and ID',
    icon: VisaIcon,
  },
  {
    id: 'drivers-license',
    title: "Driver's licence",
    icon: DriverIcon,
  },
  {
    id: 'certificates',
    title: 'Certificates',
    icon: CertificateIcon,
  },
];

export const DocumentsCard: React.FC<DocumentsCardProps> = ({
  onPress,
  documents = defaultDocuments,
}) => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDocumentsCardStyles(colors, isRTL);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Card Header */}
      <ThemedView style={styles.cardHeader} overrideTheme>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.documents.title', 'Documents')}
        </ThemedText>
        <RedirectIconComp onPress={onPress} />
      </ThemedView>

      {/* Documents List */}
      <ThemedView style={styles.documentsList} overrideTheme>
        {documents.map((document, index) => (
          <TouchableOpacity
            key={document.id}
            style={[
              styles.documentItem,
              index === documents.length - 1 && styles.lastDocumentItem,
            ]}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <ThemedView style={styles.documentIcon} overrideTheme>
              <document.icon
                width={styles.documentIconSize.fontSize}
                height={styles.documentIconSize.fontSize}
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            </ThemedView>
            <ThemedText variant="onSurface" style={styles.documentTitle}>
              {t(`profile.documents.${document.id}`, document.title)}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedView>
    </TouchableOpacity>
  );
};
