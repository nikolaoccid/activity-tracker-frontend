import { useState } from 'react';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { SearchField } from '../../../shared/ui/search-field.tsx';
import { ManageStudentOnActivity } from './manage-student-on-activity.tsx';

export function ManageStudentOnActivityContainer() {
  const [query, setQuery] = useState<string | undefined>(undefined);

  return (
    <PageContainer>
      <CenterContent>
        <SearchField onSearch={(query) => setQuery(query || undefined)} />
        <ManageStudentOnActivity query={query} />
      </CenterContent>
    </PageContainer>
  );
}
