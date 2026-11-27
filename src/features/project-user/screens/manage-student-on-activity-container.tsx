import { useState } from 'react';

import { CenterContent, PageContainer } from '../../../shared/ui/common-styles.ts';
import { GlobalSearch } from '../../shell';
import { ManageStudentOnActivity } from './manage-student-on-activity.tsx';

export function ManageStudentOnActivityContainer() {
  const [query, setQuery] = useState<string | undefined>(undefined);

  return (
    <PageContainer>
      <CenterContent>
        <GlobalSearch setSearchQuery={setQuery} />
        <ManageStudentOnActivity query={query} />
      </CenterContent>
    </PageContainer>
  );
}
