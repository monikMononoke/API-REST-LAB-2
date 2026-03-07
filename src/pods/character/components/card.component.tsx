import React from 'react';
import { Dialog, DialogTitle, DialogContent } from '@mui/material';
import { Character } from '../api';
import { FormComponent } from './form/form.component';
import * as classes from './card.component.styles';

interface Props {
  character: Character;
  handleUpdate: (character: Character) => void;
}

export const CardComponent: React.FunctionComponent<Props> = (props) => {
  const { character, handleUpdate } = props;
  const [openDialog, setOpenDialog] = React.useState(false);

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSave = (updatedCharacter: Character) => {
    handleUpdate(updatedCharacter);
    handleCloseDialog();
  };

  return (
    <div className={classes.container}>
      <div className={classes.card}>
        <div>
          <h2>{character.name}</h2>
        </div>
        <div>
          {character.image ? (
            <img
              className={classes.image}
              src={character.image}
              alt={character.name}
            />
          ) : null}
        </div>
      </div>

      <div className={classes.container}>
        <div>
          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Type: {character.type}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
          {character.bestSentence ? (
            <p>Best Sentence: {character.bestSentence}</p>
          ) : null}
          <button className={classes.button} onClick={handleOpenDialog}>
            Add best sentence
          </button>
        </div>
      </div>

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Add Best Sentence</DialogTitle>
        <DialogContent>
          <FormComponent character={character} onSave={handleSave} />
        </DialogContent>
      </Dialog>
    </div>
  );
};
