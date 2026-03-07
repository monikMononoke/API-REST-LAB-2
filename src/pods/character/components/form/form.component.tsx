import { TextFieldComponent } from '#common/components';
import { formValidation } from '#pods/character/character.validations';
import { Character } from '#pods/character/character.vm';
import { Button } from '@mui/material';
import { Formik, Form } from 'formik';
import React from 'react';

interface Props {
  character: Character;
  onSave: (character: Character) => void;
}

export const FormComponent: React.FunctionComponent<Props> = ({
  character,
  onSave,
}) => {
  return (
    <Formik
      onSubmit={onSave}
      initialValues={character}
      enableReinitialize={true}
      validate={formValidation.validateForm}
    >
      {() => (
        <Form>
          <TextFieldComponent name="bestSentence" label="Best Sentence" />
          <Button type="submit" variant="contained" color="primary">
            Save
          </Button>
        </Form>
      )}
    </Formik>
  );
};
