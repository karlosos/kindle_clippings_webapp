import { formatVersion } from './appVersion';

test('Tagged commit is shown as the tag alone', () => {
    expect(formatVersion('v0.1.0-0-gb4731cc\n')).toBe('v0.1.0');
});

test('Commit after a tag is shown as the tag and the short commit id', () => {
    expect(formatVersion('v0.1.0-26-gb4731cc\n')).toBe('v0.1.0-b4731cc');
});

test('Tag containing dashes is kept whole', () => {
    expect(formatVersion('v1.0.0-beta-2-3-gb4731cc')).toBe(
        'v1.0.0-beta-2-b4731cc',
    );
});
