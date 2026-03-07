import * as React from 'react';
import { Link } from 'react-router';
import {
  Card,
  CardHeader,
  CardContent,
  CardMedia,
  Button,
  Avatar,
} from '@mui/material';

import { linkRoutes } from '#core/router/routes';
import { StatusIndicator } from '#common/components';
import * as vm from '../character-collection.vm';
import * as classes from './character-card.styles';

interface Props {
  character: vm.Character;
}

export const CharacterCard: React.FunctionComponent<Props> = (props) => {
  const { character } = props;

  return (
    <Card style={{ backgroundColor: '#282c34' }}>
      <CardHeader
        avatar={<Avatar aria-label="character">{character.name[0]}</Avatar>}
      />
      <Link to={linkRoutes.character(character.id)}>
        <CardContent>
          <div className={classes.content}>
            <CardMedia
              image={character.image}
              title={character.name}
              style={{ height: 0, paddingTop: '56.25%' }}
            />
            <StatusIndicator status={character.status} />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
};
