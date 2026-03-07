import React from 'react';
import { useParams } from 'react-router-dom';
import * as api from './api';
import { Character, createEmptyCharacter } from './character.vm';
import { CharacterComponent } from './character.component';
import {
  mapCharacterFromApiToVm,
  mapCharacterFromVmToApi,
} from './character.mappers';

export const CharacterContainer: React.FunctionComponent = (props) => {
  const [character, setCharacter] = React.useState<Character>(
    createEmptyCharacter()
  );

  const { id } = useParams<{ id: string }>();

  const handleLoadCharacter = async () => {
    await api
      .getCharacter(id)
      .then((result) => setCharacter(mapCharacterFromApiToVm(result)));
  };

  const handleUpdate = (character: Character) => () => {
    const sentence = prompt(`Enter the best sentence of  ${character.name}`);
    if (sentence) {
      updateCharacter({ ...character, bestSentence: sentence });
    }
  };

  const updateCharacter = async (character: Character) => {
    await api.updateCharacter(mapCharacterFromVmToApi(character));
    setCharacter(character);
  };

  React.useEffect(() => {
    handleLoadCharacter();
  }, [id]);

  return (
    <CharacterComponent character={character} handleUpdate={handleUpdate} />
  );
};
