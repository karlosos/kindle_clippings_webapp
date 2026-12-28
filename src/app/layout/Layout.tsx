import React, { type PropsWithChildren } from 'react';

import Header from './header/Header';
import { Container } from './Layout.style';
import Sidebar from './sidebar/Sidebar';
import Toasts from './toasts/Toasts';

const Layout = ({ children }: PropsWithChildren) => {
    // TODO: simplify this tree

    return (
        <Container>
            <header>
                <Header />
            </header>
            <main>
                <aside>
                    <Sidebar />
                </aside>
                <article>{children}</article>
            </main>
            <footer />
            <Toasts />
        </Container>
    );
};

export default Layout;
