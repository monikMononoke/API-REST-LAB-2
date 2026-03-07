import * as React from 'react';

import * as vm from './character-collection.vm';
import { CharacterCollectionComponent } from './character-collection.component';
import { useCharacterCollection } from './character-collection.hook';

export const CharacterCollectionContainer = () => {
  const { characterCollection, loadCharacterCollection } =
    useCharacterCollection();

  React.useEffect(() => {
    loadCharacterCollection();
  }, []);

  const handleEdit = (char: vm.Character) => {
    console.log('Edited', char.name);
  };

  return <CharacterCollectionComponent characters={characterCollection} />;
};
