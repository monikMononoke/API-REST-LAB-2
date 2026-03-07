import React from 'react';

import { Character } from './character.vm';
import { CardComponent } from './components/card.component';

interface Props {
  character: Character;
  handleUpdate: (character: Character) => () => void;
}

export const CharacterComponent: React.FunctionComponent<Props> = (props) => {
  const { character, handleUpdate } = props;

  return <CardComponent character={character} handleUpdate={handleUpdate} />;
};
