# API REST LABORATORY FOR LEMONCODE MASTER FRONT END

The laboratory is a simple React application that consumes the [Rick and Morty API](https://rickandmortyapi.com/) to display a list of characters and their details.

**To install the dependencies, run:**

```bash
npm install
```

**To start the application, run:**

```bash
npm start
```

## Implementation Details

In this example, we have implemented the feature to update the best sentence of a character. To do this, we have added a button in the character card that opens a prompt to enter the new best sentence. Once the user enters the new sentence, it is sent to the API to update the character's information. The application then fetches the updated character data and displays it on the screen.

### Where to look for the implementation

- The `handleUpdate` function is defined in the `character.container.tsx` file, which is responsible for handling the update logic and making the API call to update the character's best sentence.

- The `CharacterComponent` in the `character.component.tsx` file has been updated to pass the `handleUpdate` function as a prop to the `CardComponent`.

- The `CardComponent` in the `card.component.tsx` file has been updated to include a button that triggers the `handleUpdate` function when clicked.

- The API call to update the character's best sentence is made in the `updateCharacter` function, which is defined in the `character.service.ts` file. This function sends a PUT request to the API with the updated character data.

- The application then fetches the updated character data and displays it on the screen by calling the `handleLoadCharacter` function after the update is successful.

- The mapping of the character data from the API to the view model is done in the `mapCharacterFromApiToVm` function, which is defined in the `character.mapper.ts` file. This function ensures that the character data is properly formatted for display in the application.
