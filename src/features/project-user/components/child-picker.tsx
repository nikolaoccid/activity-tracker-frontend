import { useTranslation } from 'react-i18next';

import { type EnrolledUserResponse } from '../../../shared/api';
import { croatianDateFormat } from '../../../shared/utils/croatian-date-format.ts';
import { PickCheck, PickList, PickName, PickRow } from './wizard/pick-list.tsx';

/** One checkbox row per child: name, then guardian and date of birth. */
export function ChildPicker({
  children,
  chosen,
  onToggle,
}: {
  children: EnrolledUserResponse[];
  chosen: Set<number>;
  onToggle: (id: number) => void;
}) {
  const { t } = useTranslation();
  return (
    <PickList>
      {children.map((child) => {
        const id = `child-${child.id}`;
        return (
          <PickRow key={child.id} checked={chosen.has(child.id)}>
            <PickCheck id={id} type="checkbox" checked={chosen.has(child.id)} onChange={() => onToggle(child.id)} />
            <PickName htmlFor={id}>
              {child.childName} {child.childSurname}
              <small>
                {t('Guardian')}: {child.guardianName} {child.guardianSurname} · {croatianDateFormat(child.dateOfBirth)}
              </small>
            </PickName>
            <span />
          </PickRow>
        );
      })}
    </PickList>
  );
}
