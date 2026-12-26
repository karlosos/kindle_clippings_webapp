import React from 'react';
import { Button } from 'semantic-ui-react';

import { useAppSelector } from '../../hooks';
import {
    Buttons,
    Description,
    Page,
    PageTitle,
    Row,
    RowText,
} from '../../layout/Page.style';
import { selectIsLibraryEmpty } from '../clippings/clippingsSlice';
import DeleteAllData from '../clippings/DeleteAllData';
import useLoadDemo from './useLoadDemo';

const Demo = () => {
    const isLibraryEmpty = useAppSelector(selectIsLibraryEmpty);
    const onDemoLoad = useLoadDemo();

    return (
        <Page>
            <PageTitle>Demo data</PageTitle>
            <Row>
                <RowText>
                    <Description>
                        Load a few sample books to see how the app works without
                        your own clippings.
                        {!isLibraryEmpty && (
                            <>
                                {' '}
                                <strong>
                                    This replaces the highlights you have now.
                                </strong>
                            </>
                        )}
                    </Description>
                </RowText>
                <Buttons>
                    {' '}
                    <Button positive onClick={onDemoLoad}>
                        Load demo data
                    </Button>
                </Buttons>
            </Row>

            <DeleteAllData />
        </Page>
    );
};

export default Demo;
