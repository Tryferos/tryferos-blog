import { VocabularyLayout } from '@/features/vocabulary-layout';

export default function Layout({ children }: LayoutProps<'/vocabulary'>) {
  return <VocabularyLayout>{children}</VocabularyLayout>;
}
