import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React, { FC } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { createSectionListBlockStyles } from '../styles/SectionListBlockStyles';
import { SvgProps } from 'react-native-svg';
import { navigate } from '@routes/navigation_handler';

export interface DocumentItem {
  id: string;
  title: string;
  subtitle: string;
  icon: FC<SvgProps>;
  routes?: string;
}

export interface Section {
  id: string;
  title: string;
  data: DocumentItem[];
}
interface SectionListBlockProps {
  title: string;
  data: DocumentItem[];
  handleDocumentPress: (documentTitle: string, icon: FC<SvgProps>) => void;
}

export const SectionListBlock: React.FC<SectionListBlockProps> = ({
  title,
  data,
  handleDocumentPress,
}) => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createSectionListBlockStyles(colors);

  const renderCard = ({
    item,
  }: {
    item: DocumentItem;
    t: (key: string, fallback: string) => string;
  }) => (
    <TouchableOpacity
      onPress={() => handleDocumentPress(item.title, item.icon)}
      style={styles.card}
    >
      <ThemedView style={styles.iconBg} overrideTheme>
        <item.icon />
      </ThemedView>
      <ThemedText size={ETextVariant.Size_03_Weight_500}>
        {item.title}
      </ThemedText>
      <ThemedText size={ETextVariant.Size_02_Weight_400}>
        {item.subtitle}
      </ThemedText>
    </TouchableOpacity>
  );

  return (
    <ThemedView overrideTheme>
      <ThemedText
        size={ETextVariant.Size_04_Weight_500}
        style={styles.sectionTitle}
      >
        {t(`profile.sections`, title)}
      </ThemedText>
      <FlatList
        data={data}
        keyExtractor={subItem => subItem.id}
        renderItem={({ item }) => renderCard({ item, t })}
        numColumns={2}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        scrollEnabled={false}
      />
    </ThemedView>
  );
};
