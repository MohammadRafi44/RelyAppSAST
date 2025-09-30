import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createDocumentsCardStyles } from '../styles/DocumentsCardStyles';

interface DocumentItem {
  id: string;
  title: string;
  icon: string;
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
    icon: '📘',
  },
  {
    id: 'visa-id',
    title: 'Visa and ID',
    icon: '🆔',
  },
  {
    id: 'drivers-license',
    title: "Driver's licence",
    icon: '🚗',
  },
  {
    id: 'certificates',
    title: 'Certificates',
    icon: '📄',
  },
];

export const DocumentsCard: React.FC<DocumentsCardProps> = ({
  onPress,
  documents = defaultDocuments,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDocumentsCardStyles(colors, isRTL);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.documents.title', 'Documents')}
        </ThemedText>
        <View style={styles.expandIcon}>
          <ThemedText variant="onPrimary" style={styles.expandIconText}>
            ↗
          </ThemedText>
        </View>
      </View>

      {/* Documents List */}
      <View style={styles.documentsList}>
        {documents.map((document, index) => (
          <TouchableOpacity
            key={document.id}
            style={[
              styles.documentItem,
              index === documents.length - 1 && styles.lastDocumentItem,
            ]}
            onPress={document.onPress}
            activeOpacity={0.7}
          >
            <View style={styles.documentIcon}>
              <ThemedText variant="onPrimary" style={styles.iconText}>
                {document.icon}
              </ThemedText>
            </View>
            <ThemedText variant="onSurface" style={styles.documentTitle}>
              {t(`profile.documents.${document.id}`, document.title)}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </View>
    </TouchableOpacity>
  );
};
