import { ValidationSchema, Validators } from '@lemoncode/fonk';
import { createFormikValidation } from '@lemoncode/fonk-formik';

const validationSchema: ValidationSchema = {
  field: {
    bestSentence: [
      {
        validator: Validators.required,
      },
    ],
  },
};

export const formValidation = createFormikValidation(validationSchema);

export const validateBestSentenceRequired = (
  bestSentence: string
): string | undefined => {
  if (!bestSentence.trim()) {
    return 'Best sentence is required';
  }

  return undefined;
};
