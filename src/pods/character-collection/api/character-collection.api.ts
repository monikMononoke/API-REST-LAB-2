import * as api from './character-collection.api-model';
import Axios from 'axios';

const url = '/api/character';

export const getCharacterCollection = async (): Promise<api.Character[]> => {
  return await Axios.get<api.Root>(url).then(
    (response) => response.data.results
  );
};
