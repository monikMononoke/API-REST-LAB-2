import { Character, Root } from './character.api-model';
import Axios from 'axios';

const url = '/api/character';

export const getCharacter = async (id: string): Promise<Character> => {
  return await Axios.get(`${url}/${id}`).then((response) => response.data);
};
