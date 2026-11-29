import styled from '@emotion/styled';

/** Vertical stack of the cards and fields of one step. */
export const StepForm = styled.form`
  display: flex;
  flex: 1; /* a short step still pushes its footer to the bottom of the screen */
  flex-direction: column;
  gap: 16px;
`;
