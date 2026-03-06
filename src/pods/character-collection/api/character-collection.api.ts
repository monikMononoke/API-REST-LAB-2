import { Character, Root } from './character-collection.api-model';
import Axios from 'axios';

const url = '/api/character';

export const getCharacterCollection = async (): Promise<Character[]> => {
  return await Axios.get<Root>(url).then((response) => response.data.results);
};
