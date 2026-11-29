import { FormikProvider } from 'formik';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { PuffLoader } from 'react-spinners';

import { Card, CardBody, CardHeader } from '../../../shared/ui/card.tsx';
import { Button, Select } from '../../../shared/ui/common-styles.ts';
import { Spinner } from '../../../shared/ui/spinner.tsx';
import { colors } from '../../../shared/ui/theme.ts';
import { RequestFields } from '../components/request-fields.tsx';
import { RequestList } from '../components/request-list.tsx';
import { StepForm } from '../components/wizard/step-form.tsx';
import { WizardFooter } from '../components/wizard/wizard-footer.tsx';
import { WizardShell } from '../components/wizard/wizard-shell.tsx';
import { useActivityEnrollments } from '../hooks/use-activity-enrollments.ts';
import { useRequestForm } from '../hooks/use-request-form.ts';
import { useUserEnrollment } from '../hooks/use-user-enrollment.ts';
import { splitRequests, useDeleteUserRequest, useUserRequests } from '../hooks/use-user-requests.ts';
import { stepPath } from '../model/enrollment-steps.ts';

/** Step 4 (optional): equipment the child needs for one of their activities. Add as many as needed, then finish. */
export function WizardRequestsStep() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { startYear } = useParams();
  const { user, enrollment, isLoading } = useUserEnrollment();
  const { data: attendances } = useActivityEnrollments(enrollment?.id);
  const { data: requests } = useUserRequests(enrollment?.id);
  const { mutate: deleteRequest } = useDeleteUserRequest();
  const [picked, setPicked] = useState<number | undefined>(undefined);
  const activityId = picked ?? attendances?.[0]?.id ?? 0;
  const { formik, isSaving } = useRequestForm({ activityId, onDone: () => undefined });
  const userUrl = `/${startYear}/users/${user?.id}`;
  const added = splitRequests(requests).activityRequests;
  if (isLoading || isSaving) return <Spinner SpinnerComponent={PuffLoader} color={colors.blue500} />;
  return (
    <WizardShell
      step="requests"
      headerText={`${user?.childName ?? ''} ${user?.childSurname ?? ''}`}
      title={t('Equipment requests')}
      lead={t('Optional. Add what the child needs for an activity, or finish without.')}
    >
      {attendances && attendances.length > 0 ? (
        <>
          <FormikProvider value={formik}>
            <Card>
              <CardHeader>
                <h2>{t('New request')}</h2>
              </CardHeader>
              <CardBody>
                <StepForm onSubmit={formik.handleSubmit}>
                  <label htmlFor="request-activity">{t('Activity')}</label>
                  <Select
                    id="request-activity"
                    value={activityId}
                    onChange={(event) => setPicked(Number(event.target.value))}
                  >
                    {attendances.map((attendance) => (
                      <option key={attendance.id} value={attendance.id}>
                        {attendance.activity?.activityName}
                      </option>
                    ))}
                  </Select>
                  <RequestFields compact />
                  <Button type="submit">{t('Add request')}</Button>
                </StepForm>
              </CardBody>
            </Card>
          </FormikProvider>
          {added.length > 0 && (
            <Card>
              <CardHeader>
                <h2>{t('Requests added')}</h2>
              </CardHeader>
              <CardBody>
                <RequestList requests={added} onDelete={(id) => deleteRequest(id)} />
              </CardBody>
            </Card>
          )}
        </>
      ) : (
        <Card>
          <CardBody>{t('Add an activity first to request equipment for it.')}</CardBody>
        </Card>
      )}
      <WizardFooter
        back={{ label: t('Back'), onClick: () => navigate(stepPath(startYear, user?.id, 'activities')) }}
        next={{
          label: added.length > 0 ? t('Finish') : t('Finish without requests'),
          onClick: () => navigate(userUrl),
        }}
      />
    </WizardShell>
  );
}
