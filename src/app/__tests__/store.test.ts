import { toggleFavourite } from '../features/clippings/clippingsSlice';
import { loadState } from '../localStorage';
import { clippingsSimple } from '../tests_utils/fixtures/clippings-simple';

test('Store starts from saved state and saves changes', async () => {
    const id = 'df4a7109-8808-55b3-945e-cfe04814db7c';
    localStorage.setItem(
        'state',
        JSON.stringify({ clippings: clippingsSimple }),
    );
    // imported here because the store reads localStorage when it is loaded
    const { default: store } = await import('../store');

    expect(store.getState().clippings).toEqual(clippingsSimple);
    store.dispatch(toggleFavourite(id));
    expect(loadState()?.clippings.quotes[id].favourite).toBe(true);
});
