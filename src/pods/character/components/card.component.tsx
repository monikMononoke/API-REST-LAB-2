import React from 'react';
import { Character } from '../api';
import * as classes from './card.component.styles';

interface Props {
  character: Character;
  handleUpdate: (character: Character) => () => void;
}

export const CardComponent: React.FunctionComponent<Props> = (props) => {
  const { character, handleUpdate } = props;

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
          <button className={classes.button} onClick={handleUpdate(character)}>
            Add best sentence
          </button>
        </div>
      </div>
    </div>
  );
};
