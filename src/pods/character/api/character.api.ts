import { Character } from './character.api-model';
import Axios from 'axios';
import * as api from './character.api-model';
import * as vm from '../character.vm';
import { mapCharacterFromVmToApi } from '../character.mappers';

const url = '/api/character';

export const getCharacter = async (id: string): Promise<Character> => {
  return await Axios.get(`${url}/${id}`).then((response) => response.data);
};

export const updateCharacter = async (
  character: vm.Character
): Promise<boolean> => {
  const characterToSave = mapCharacterFromVmToApi(character);
  return await Axios.put<api.Character>(
    `${url}/${character.id}`,
    characterToSave
  ).then(() => true);
};
