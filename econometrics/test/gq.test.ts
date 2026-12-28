const { GoldfeldQuandt } = require('../gq.js');

describe('goldfeld-quandt test: ', () => {
    it('gives F = 4 when the residuals double between the first and last third', () => {
        // Residuals in each outer third are +-1, -+2, +-1 times the scale.
        const third = (start, scale) => [[start, scale], [start + 1, -2 * scale], [start + 2, scale]];
        let data = [...third(0, 1), ...third(3, 1), ...third(6, 2)];

        let ret = GoldfeldQuandt(data);

        expect(ret.F).toBeCloseTo(4, 10);
        expect(ret.n).toEqual(6);
    });
});
